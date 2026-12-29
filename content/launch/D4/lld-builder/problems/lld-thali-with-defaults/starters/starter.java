import java.io.*;
import java.util.*;

class Thali {
    private final String sabzi, rice;
    private final int rotis, spice;
    private final boolean curd;
    private final List<String> extras;

    Thali(String sabzi, int rotis, String rice, int spice, boolean curd, List<String> extras) {
        this.sabzi = sabzi;
        this.rotis = rotis;
        this.rice = rice;
        this.spice = spice;
        this.curd = curd;
        this.extras = new ArrayList<>(extras);
    }

    String show() {
        int price = 60 + 8 * rotis + 20 * extras.size() + (rice.equals("none") ? 0 : 30) + (curd ? 15 : 0);
        return sabzi + " rotis " + rotis + " rice " + rice + " spice " + spice + " curd " + (curd ? "yes" : "no")
            + " extras " + (extras.isEmpty() ? "-" : String.join(" ", extras)) + " price " + price;
    }
}

class ThaliBuilder {
    ThaliBuilder(String sabzi) {} // TODO

    ThaliBuilder rotis(int count) { return this; }

    ThaliBuilder rice(String kind) { return this; }

    ThaliBuilder spice(int level) { return this; }

    ThaliBuilder curd(boolean wanted) { return this; }

    ThaliBuilder extra(String name) { return this; }

    Thali build() { return new Thali("", 0, "", 0, false, List.of()); }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, ThaliBuilder> tables = new HashMap<>();
        for (String t : List.of("a", "b", "c")) tables.put(t, new ThaliBuilder("aloo"));
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), t = in.next();
            ThaliBuilder order = tables.get(t);
            switch (name) {
                case "new" -> tables.put(t, new ThaliBuilder(in.next()));
                case "rotis" -> order.rotis(in.nextInt());
                case "rice" -> order.rice(in.next());
                case "spice" -> order.spice(in.nextInt());
                case "curd" -> order.curd(in.next().equals("yes"));
                case "extra" -> order.extra(in.next());
                case "light" -> order.rotis(0).rice("jeera").extra("salad");
                default -> out.append(order.build().show()).append('\n');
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
