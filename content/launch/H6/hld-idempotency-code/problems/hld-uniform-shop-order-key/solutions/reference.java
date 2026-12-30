import java.io.*;
import java.util.*;

/** The shop did not take the request; nothing was done. */
class ShopDown extends RuntimeException {}

interface Shop {
    /** The shop's answer to the order in body. It throws ShopDown when the shop did nothing. */
    String work(String sender, String body);
}

/** What a body asks for. */
record Wish(String item, long count) {
    static Wish read(String body) {
        Json json = Json.read(body);
        return new Wish(json.text("item"), json.num("count"));
    }
}

class Once {
    private record Name(String sender, String key) {}
    private record Kept(int since, Wish wish, String answer) {}

    private final Shop shop;
    private final int keep;
    private final Map<Name, Kept> kept = new HashMap<>();

    Once(Shop shop, int keep) {
        this.shop = shop;
        this.keep = keep;
    }

    String handle(int now, String sender, String key, String body) {
        Wish wish = Wish.read(body);
        Name name = new Name(sender, key);
        Kept old = kept.get(name);
        if (old != null && now - old.since() < keep) return old.wish().equals(wish) ? old.answer() : "key used";
        try {
            String answer = shop.work(sender, body);
            kept.put(name, new Kept(now, wish, answer));
            return answer;
        } catch (ShopDown e) {
            return "try again";
        }
    }
}

// ---- The program around your class. ----
class UniformShop implements Shop {
    final Map<String, Long> stock = new HashMap<>();
    boolean open = true;
    int made = 0;

    @Override
    public String work(String sender, String body) {
        if (!open) throw new ShopDown();
        Wish wish = Wish.read(body);
        if (stock.getOrDefault(wish.item(), 0L) < wish.count()) return "sold out";
        stock.merge(wish.item(), -wish.count(), Long::sum);
        made++;
        return "order " + made;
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
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        UniformShop shop = new UniformShop();
        Once once = new Once(shop, Integer.parseInt(in.readLine().trim()));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            if (w[0].equals("stock")) shop.stock.merge(w[1], Long.parseLong(w[2]), Long::sum);
            else if (w[0].equals("ask")) out.append(once.handle(Integer.parseInt(w[1]), w[2], w[3], w[4])).append('\n');
            else shop.open = w[0].equals("up");
        }
        out.append("orders ").append(shop.made);
        System.out.println(out);
    }
}
