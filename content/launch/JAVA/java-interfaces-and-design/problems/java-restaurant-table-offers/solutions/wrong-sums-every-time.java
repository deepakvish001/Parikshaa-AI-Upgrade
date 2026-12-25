import java.io.*;
import java.util.*;

interface Offer {
    long off(long food, long costliest);

    static Offer of(String word, int x) {
        switch (word) {
            case "none": return (food, top) -> 0;
            case "flat": return (food, top) -> food >= 3L * x ? x : 0;
            case "percent": return (food, top) -> Math.min(150, food * x / 100);
            case "star": return (food, top) -> top * x / 100;
            default: return null;
        }
    }
}

interface Billable {
    long food();

    long off();

    default long due() {
        long after = food() - off();
        return after + after / 20;
    }
}

class Table implements Billable, Comparable<Table> {
    private long food;
    private long costliest;
    private Offer offer = Offer.of("none", 0);

    void add(int price) {
        dishes.add(price);
        costliest = Math.max(costliest, price);
    }

    void use(Offer o) {
        offer = o;
    }

    private final List<Integer> dishes = new ArrayList<>();

    public long food() {
        long sum = 0;
        for (int p : dishes) sum += p;
        return sum;
    }

    public long off() {
        return offer.off(food(), costliest);
    }

    public int compareTo(Table other) {
        return Long.compare(due(), other.due());
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Table[] tables = new Table[51];
        for (int i = 1; i <= 50; i++) tables[i] = new Table();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String cmd = in.next();
            int t = in.nextInt();
            if (cmd.equals("add")) {
                tables[t].add(in.nextInt());
            } else if (cmd.equals("offer")) {
                String word = in.next();
                Offer o = Offer.of(word, in.nextInt());
                if (o != null) tables[t].use(o);
                out.append(o == null ? "bad offer\n" : "ok\n");
            } else if (cmd.equals("due")) {
                out.append(tables[t].due()).append('\n');
            } else if (cmd.equals("close")) {
                out.append("paid ").append(tables[t].due()).append('\n');
                tables[t] = new Table();
            } else {
                int b = in.nextInt();
                int c = tables[t].compareTo(tables[b]);
                out.append(c > 0 ? t : c < 0 ? b : Math.min(t, b)).append('\n');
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
