import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), n = in.nextInt(), q = in.nextInt();
        Battery[] batteries = new Battery[m + 1];
        for (int j = 1; j <= m; j++) batteries[j] = new Battery(in.nextInt());
        Lamp[] lamps = new Lamp[n + 1];
        for (int i = 1; i <= n; i++) {
            int b = in.nextInt();
            lamps[i] = new Lamp(batteries[b], in.nextInt());
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int op = in.nextInt(), a = in.nextInt(), x = in.nextInt();
            if (op == 1) {
                boolean ok = lamps[a].shoot(x);
                out.append(ok ? "yes " : "no ").append(lamps[a].left());
            } else if (op == 2) {
                lamps[a].plugInto(batteries[x]);
                out.append(lamps[a].left());
            } else {
                batteries[a].charge(x);
                out.append(batteries[a].left());
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}

// Write the classes Battery and Lamp here.
class Battery {
    Battery(int capacity) {}
    int left() { return 0; }
    boolean take(long amount) { return false; }
    void charge(int units) {}
}
class Lamp {
    Lamp(Battery battery, int draw) {}
    boolean shoot(int minutes) { return false; }
    void plugInto(Battery battery) {}
    int left() { return 0; }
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
