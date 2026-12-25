import java.io.*;
import java.util.*;

// Write Plate, the three plate classes and Counter.
interface Plate {
    long price();
    boolean ghee();
}
class Counter {
    static Plate make(String kind, int qty) {
        return null;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        List<Plate> plates = new ArrayList<>();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String cmd = in.next();
            if (cmd.equals("order")) {
                String kind = in.next();
                Plate p = Counter.make(kind, in.nextInt());
                if (p == null) {
                    out.append("no item\n");
                } else {
                    plates.add(p);
                    out.append(plates.size()).append(' ').append(p.price()).append('\n');
                }
            } else {
                int t = in.nextInt();
                if (t > plates.size()) {
                    out.append("no token\n");
                } else if (cmd.equals("ghee") && !plates.get(t - 1).ghee()) {
                    out.append("no ghee\n");
                } else {
                    out.append(plates.get(t - 1).price()).append('\n');
                }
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
