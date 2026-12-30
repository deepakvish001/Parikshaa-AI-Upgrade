import java.io.*;
import java.util.*;

/** So many days are of this kind; wanted has the servers for each of the 24 hours. */
class Kind {
    long days;
    long[] wanted;
}

/** The season and the prices. Every name is the one in the statement. */
class Need {
    Kind[] kinds;
    long open, close, full_price, market_price, hour_price, full_deposit, market_deposit, spare, cash, budget;
}

class Design {
    final long full, market;

    Design(long full, long market) {
        this.full = full;
        this.market = market;
    }
}

class Planner {
    /** The contracts to sign, or null when no design holds every need. */
    static Design mix(Need need) {
        // for k running servers: the extra server-hours of the season
        long[] inside = new long[601], outside = new long[601];
        long peakIn = 0, peakOut = 0, allDays = 0;
        for (Kind kind : need.kinds) {
            allDays += kind.days;
            for (int h = 0; h < 24; h++) {
                boolean market = need.open <= h && h < need.close;
                long servers = kind.wanted[h];
                for (int k = 0; k < servers; k++) (market ? inside : outside)[k] += kind.days * (servers - k);
                if (market) peakIn = Math.max(peakIn, servers);
                else peakOut = Math.max(peakOut, servers);
            }
        }
        Design best = null;
        long price = Long.MAX_VALUE;
        for (int full = (int) Math.max(0, peakOut - need.spare); full <= 300; full++) {
            for (int market = (int) Math.max(0, peakIn - need.spare - full); market <= 300; market++) {
                if (full * need.full_deposit + market * need.market_deposit > need.cash) break;
                long cost = allDays * (full * need.full_price + market * need.market_price);
                cost += (outside[full] + inside[full + market]) * need.hour_price;
                if (cost < price) {
                    price = cost;
                    best = new Design(full, market);
                }
            }
        }
        return price > need.budget ? null : best;
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    long extra, deposit, cost;
}

class Simulator {
    /** The season with these contracts: the most extra servers in an hour, the deposit and the bill. */
    static Result simulate(Need need, Design d) {
        Result m = new Result();
        long hours = 0, allDays = 0;
        for (Kind kind : need.kinds) {
            allDays += kind.days;
            for (int h = 0; h < 24; h++) {
                long running = d.full + (need.open <= h && h < need.close ? d.market : 0);
                long extra = Math.max(0, kind.wanted[h] - running);
                m.extra = Math.max(m.extra, extra);
                hours += kind.days * extra;
            }
        }
        m.deposit = d.full * need.full_deposit + d.market * need.market_deposit;
        m.cost = allDays * (d.full * need.full_price + d.market * need.market_price) + hours * need.hour_price;
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (d.full < 0 || d.full > 300 || d.market < 0 || d.market > 300) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("never_short", m.extra <= need.spare);
        out.put("deposit", m.deposit <= need.cash);
        out.put("cost", m.cost <= need.budget);
        return out;
    }
}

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
    static Kind kind(Json row) {
        Kind k = new Kind();
        k.days = row.at(0).num();
        k.wanted = row.at(1).list().stream().mapToLong(Json::num).toArray();
        return k;
    }

    static Need read(Json j) {
        Need n = new Need();
        n.kinds = j.list("kinds").stream().map(Main::kind).toArray(Kind[]::new);
        n.open = j.num("open");
        n.close = j.num("close");
        n.full_price = j.num("full_price");
        n.market_price = j.num("market_price");
        n.hour_price = j.num("hour_price");
        n.full_deposit = j.num("full_deposit");
        n.market_deposit = j.num("market_deposit");
        n.spare = j.num("spare");
        n.cash = j.num("cash");
        n.budget = j.num("budget");
        return n;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(in.readLine().trim());
        while (t-- > 0) {
            Need need = read(Json.read(in.readLine()));
            Design d = Planner.mix(need);
            if (d == null) {
                System.out.println("null\nno design");
                continue;
            }
            System.out.println("{\"full\": " + d.full + ", \"market\": " + d.market + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
