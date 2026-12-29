import java.io.*;
import java.util.*;

class Disk {
    static final Map<String, Integer> rates = new HashMap<>();
    static int reads = 0;

    static Map<String, Integer> readAll() {
        reads++;
        return rates;
    }
}

class RateBook {
    static RateBook getInstance() { return new RateBook(); } // TODO

    static boolean isMade() { return false; }

    static void resetForTests() {}

    int rate(String item) { return 0; }

    void change(String item, int rate) {}
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        RateBook kept = null;
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "disk" -> Disk.rates.put(in.next(), in.nextInt());
                case "ask" -> out.append(RateBook.getInstance().rate(in.next())).append('\n');
                case "change" -> RateBook.getInstance().change(in.next(), in.nextInt());
                case "made" -> out.append(RateBook.isMade() ? "yes" : "no").append('\n');
                case "reset" -> RateBook.resetForTests();
                case "reads" -> out.append(Disk.reads).append('\n');
                case "keep" -> kept = RateBook.getInstance();
                case "kept" -> out.append(kept.rate(in.next())).append('\n');
                default -> out.append(kept == RateBook.getInstance() ? "yes" : "no").append('\n');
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
