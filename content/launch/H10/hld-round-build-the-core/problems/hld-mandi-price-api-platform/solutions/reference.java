import java.io.*;
import java.math.BigInteger;
import java.util.*;

record Plan(long fee, long free, long price, long rate) {}

record Line(String key, long amount) {}

record Bill(long total, List<Line> lines) {}

class Platform {
    private static final int MONTH = 2592000;

    private final Map<String, Plan> plans;
    private final int grace;
    private final Map<String, Account> accounts = new HashMap<>();
    private final Map<String, Key> keys = new LinkedHashMap<>(); // in the order made

    private record Choice(int firstMonth, Plan plan) {}

    private static class Account {
        final List<Choice> choices = new ArrayList<>(); // oldest first
        final Set<String> seen = new HashSet<>();
        final Map<Integer, Map<String, Long>> units = new HashMap<>(); // month: key: units
        int minute = -1, calls = 0;

        Plan plan(int month) {
            Plan plan = null;
            for (Choice c : choices) if (c.firstMonth <= month) plan = c.plan;
            return plan;
        }
    }

    private static class Key {
        final Account account;
        int end = Integer.MAX_VALUE; // the first second it does not work

        Key(Account account) { this.account = account; }
    }

    Platform(Map<String, Plan> plans, int grace) {
        this.plans = plans;
        this.grace = grace;
    }

    void open(String account, String plan) {
        accounts.put(account, new Account());
        accounts.get(account).choices.add(new Choice(0, plans.get(plan)));
    }

    void change(int now, String account, String plan) {
        accounts.get(account).choices.add(new Choice(now / MONTH + 1, plans.get(plan)));
    }

    String makeKey(int now, String account) { return add(accounts.get(account)); }

    private String add(Account account) {
        String name = "k" + (keys.size() + 1);
        keys.put(name, new Key(account));
        return name;
    }

    String replace(int now, String key) {
        Key old = keys.get(key);
        if (old == null || old.end != Integer.MAX_VALUE) return null;
        old.end = now + grace;
        return add(old.account);
    }

    String call(int now, String key, String request, long units) {
        Key k = keys.get(key);
        if (k == null || now >= k.end) return "bad key";
        Account a = k.account;
        if (a.seen.contains(request)) return "ok";
        if (a.minute != now / 60) {
            a.minute = now / 60;
            a.calls = 0;
        }
        if (a.calls >= a.plan(now / MONTH).rate()) return "slow down";
        a.calls++;
        a.seen.add(request);
        a.units.computeIfAbsent(now / MONTH, m -> new HashMap<>()).merge(key, units, Long::sum);
        return "ok";
    }

    Bill bill(String account, int month) {
        Account a = accounts.get(account);
        Plan plan = a.plan(month);
        Map<String, Long> byKey = a.units.getOrDefault(month, Map.of());
        long used = byKey.values().stream().mapToLong(Long::longValue).sum();
        // units × price and charge × units do not fit in a long
        long charge = big(Math.max(0, used - plan.free())).multiply(big(plan.price())).add(big(999)).divide(big(1000)).longValue();
        List<String> names = keys.keySet().stream().filter(byKey::containsKey).toList();
        Map<String, Long> amounts = new HashMap<>(), lost = new HashMap<>();
        long missing = charge;
        for (String key : names) {
            BigInteger[] share = big(charge).multiply(big(byKey.get(key))).divideAndRemainder(big(used));
            amounts.put(key, share[0].longValue());
            lost.put(key, share[1].longValue());
            missing -= share[0].longValue();
        }
        List<String> byLoss = new ArrayList<>(names);
        byLoss.sort(Comparator.comparing(lost::get, Comparator.reverseOrder()));
        for (String key : byLoss.subList(0, (int) missing)) amounts.merge(key, 1L, Long::sum);
        return new Bill(plan.fee() + charge, names.stream().map(key -> new Line(key, amounts.get(key))).toList());
    }

    private static BigInteger big(long n) { return BigInteger.valueOf(n); }
}

// ---- The program around your class: it plays the customers, who repeat calls when an answer is lost. ----
// One line of JSON: need.num("reads"), need.text("name"), need.list("pages"), and page.at(0).num() inside a list.
class Json {
    private final Object value;

    private Json(Object value) { this.value = value; }

    static Json read(String line) { return new Json(new Reader(line).value()); }

    boolean isNull() { return value == null; }
    boolean isText() { return value instanceof String; }
    long num() { return (Long) value; }
    String text() { return (String) value; }
    boolean yes() { return (Boolean) value; }
    @SuppressWarnings("unchecked")
    List<Json> list() { return (List<Json>) value; }
    @SuppressWarnings("unchecked")
    Map<String, Json> map() { return (Map<String, Json>) value; }
    Json at(int i) { return list().get(i); }
    boolean has(String name) { return map().containsKey(name); }
    Json get(String name) { return map().get(name); }
    long num(String name) { return get(name).num(); }
    String text(String name) { return get(name).text(); }
    List<Json> list(String name) { return get(name).list(); }

    private static class Reader {
        private final String s;
        private int i = 0;

        Reader(String s) { this.s = s; }

        private boolean skip(char c) {
            while (i < s.length() && s.charAt(i) == ' ') i++;
            if (i < s.length() && s.charAt(i) == c) { i++; return true; }
            return false;
        }

        private String word() {
            StringBuilder out = new StringBuilder();
            while (s.charAt(i) != '"') {
                char c = s.charAt(i++);
                if (c == '\\') {
                    c = s.charAt(i++);
                    if (c == 'n') c = '\n';
                    if (c == 'u') { c = (char) Integer.parseInt(s.substring(i, i + 4), 16); i += 4; }
                }
                out.append(c);
            }
            i++;
            return out.toString();
        }

        Object value() {
            if (skip('{')) {
                Map<String, Json> map = new LinkedHashMap<>();
                while (!skip('}')) {
                    skip(',');
                    skip('"');
                    String name = word();
                    skip(':');
                    map.put(name, new Json(value()));
                }
                return map;
            }
            if (skip('[')) {
                List<Json> list = new ArrayList<>();
                while (!skip(']')) {
                    skip(',');
                    list.add(new Json(value()));
                }
                return list;
            }
            if (skip('"')) return word();
            int from = i;
            while (i < s.length() && ",]} ".indexOf(s.charAt(i)) < 0) i++;
            String t = s.substring(from, i);
            return t.equals("null") ? null : t.equals("true") || t.equals("false") ? (Object) t.equals("true") : (Object) Long.parseLong(t);
        }
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        Json first = Json.read(in.readLine());
        Map<String, Plan> plans = new LinkedHashMap<>();
        first.get("plans").map().forEach((name, p) -> plans.put(name, new Plan(p.num("fee"), p.num("free"), p.num("price"), p.num("rate"))));
        Platform platform = new Platform(plans, (int) first.num("grace"));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            switch (w[0]) {
                case "open" -> platform.open(w[1], w[2]);
                case "change" -> platform.change(Integer.parseInt(w[1]), w[2], w[3]);
                case "make_key" -> out.append(platform.makeKey(Integer.parseInt(w[1]), w[2])).append("\n");
                case "replace" -> {
                    String key = platform.replace(Integer.parseInt(w[1]), w[2]);
                    out.append(key == null ? "no key" : key).append("\n");
                }
                case "call" -> out.append(w[3]).append(" ").append(platform.call(Integer.parseInt(w[1]), w[2], w[3], Long.parseLong(w[4]))).append("\n");
                default -> {
                    Bill bill = platform.bill(w[1], Integer.parseInt(w[2]));
                    out.append(w[1]).append(" total ").append(bill.total());
                    for (Line line : bill.lines()) out.append(" ").append(line.key()).append("=").append(line.amount());
                    out.append("\n");
                }
            }
        }
        System.out.print(out);
    }
}
