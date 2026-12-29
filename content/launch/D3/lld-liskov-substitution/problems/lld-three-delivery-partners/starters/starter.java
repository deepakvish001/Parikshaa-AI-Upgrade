import java.io.*;
import java.util.*;

interface Partner {
    int quote(int grams, int km);

    boolean book(String id, int grams, int km);

    boolean cancel(String id);

    int due();
}

class CyclePartner implements Partner {
    private final Map<String, Integer> open = new HashMap<>();
    public int quote(int grams, int km) {
        if (grams > 5000) throw new IllegalArgumentException("too heavy for a cycle");
        return 10 + 2 * km;
    }

    public boolean book(String id, int grams, int km) {
        if (open.containsKey(id)) return false;
        open.put(id, quote(grams, km));
        return true;
    }

    public boolean cancel(String id) { return open.remove(id) != null; }
    public int due() {
        int sum = 0;
        for (int price : open.values()) sum += price;
        return sum;
    }
}

class VanPartner implements Partner {
    private final Map<String, Integer> prices = new HashMap<>();
    private int due = 0;
    public int quote(int grams, int km) {
        if (grams < 2000) throw new IllegalArgumentException("too light for a van");
        return 60 + km + 4 * ((grams + 999) / 1000);
    }

    public boolean book(String id, int grams, int km) {
        prices.put(id, quote(grams, km));
        due += prices.get(id);
        return true;
    }

    public boolean cancel(String id) {
        if (!prices.containsKey(id)) return false;
        due -= prices.remove(id);
        return true;
    }

    public int due() { return due; }
}

class DronePartner implements Partner {
    private final Map<String, Integer> prices = new HashMap<>();
    private int paise = 0;
    public int quote(int grams, int km) { return km <= 20 ? 2550 + grams : 0; }
    public boolean book(String id, int grams, int km) {
        if (prices.containsKey(id) || km > 20) return false;
        prices.put(id, quote(grams, km));
        paise += prices.get(id);
        return true;
    }

    public boolean cancel(String id) {
        if (!prices.containsKey(id)) return false;
        paise -= prices.remove(id) / 2;
        return true;
    }

    public int due() { return paise; }
}

class Dispatcher {
    void addPartner(String name, Partner partner) {} // TODO
    String send(String id, int grams, int km) { return "-"; }
    boolean cancel(String id) { return false; }
    int total() { return 0; }
}

// ---- The program around your classes. ----
class Walker implements Partner {
    private final Map<String, Integer> jobs = new TreeMap<>();

    public int quote(int grams, int km) { return 6 * km + 4 * ((grams + 999) / 1000); }

    public boolean book(String id, int grams, int km) { return jobs.putIfAbsent(id, quote(grams, km)) == null; }

    public boolean cancel(String id) { return jobs.remove(id) != null; }

    public int due() { return jobs.values().stream().mapToInt(x -> x).sum(); }
}

public class Main {
    static String test(Partner p) {
        try {
            int before = p.due();
            for (int[] a : new int[][] {{1, 1}, {1999, 20}, {5000, 7}, {5001, 21}, {20000, 60}}) {
                int price = p.quote(a[0], a[1]);
                if (price < 1) return "price";
                if (!p.book("#1", a[0], a[1])) return "refused";
                if (p.due() != before + price) return "money";
                if (p.book("#1", a[0], a[1])) return "twice";
                if (!p.cancel("#1")) return "refused";
                if (p.due() != before) return "money";
                if (p.cancel("#1")) return "twice";
            }
            return "ok";
        } catch (IllegalArgumentException e) {
            return "refused";
        }
    }

    static String quote(Partner p, int grams, int km) {
        try {
            return "" + p.quote(grams, km);
        } catch (IllegalArgumentException e) {
            return "refused";
        }
    }

    static Partner make(String kind) {
        switch (kind) {
            case "cycle": return new CyclePartner();
            case "van": return new VanPartner();
            case "drone": return new DronePartner();
            default: return new Walker();
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Partner> partners = new HashMap<>();
        Dispatcher office = new Dispatcher();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "partner" -> {
                    String name = in.next();
                    partners.put(name, make(in.next()));
                    office.addPartner(name, partners.get(name));
                }
                case "test" -> out.append(test(partners.get(in.next()))).append('\n');
                case "quote" -> out.append(quote(partners.get(in.next()), in.nextInt(), in.nextInt())).append('\n');
                case "due" -> out.append(partners.get(in.next()).due()).append('\n');
                case "send" -> out.append(office.send(in.next(), in.nextInt(), in.nextInt())).append('\n');
                case "cancel" -> out.append(office.cancel(in.next()) ? "yes\n" : "no\n");
                default -> out.append(office.total()).append('\n');
            }
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
