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

class Battery {
    private final int capacity;
    private int units;

    Battery(int capacity) {
        this.capacity = capacity;
        this.units = capacity;
    }

    int left() {
        return units;
    }

    boolean take(long amount) {
        if (amount > units) return false;
        units -= (int) amount;
        return true;
    }

    void charge(int more) {
        units = (int) Math.min(capacity, (long) units + more);
    }
}

class Lamp {
    private Battery battery;
    private final int draw;
    private int own;

    Lamp(Battery battery, int draw) {
        this.battery = battery;
        this.draw = draw;
        this.own = battery.left();
    }

    boolean shoot(int minutes) {
        long need = (long) draw * minutes;
        if (need > own) return false;
        own -= (int) need;
        return true;
    }

    void plugInto(Battery other) {
        battery = other;
        own = other.left();
    }

    int left() {
        return own;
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
