import java.io.*;
import java.util.*;

public class Main {
    // open, pay, close and bal return the balance to print, or a negative code:
    // -1 UNKNOWN, -2 EXISTS, -3 LOW. open returns 0 when it works.
    static class WalletBook {
        private final HashMap<Integer, Integer> where = new HashMap<>();
        private final int[] up = new int[250005];
        private final long[] value = new long[250005], size = new long[250005];
        private final PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        private long extra = 0, money = 0;
        private int groups = 0;

        private int make(long v, long s) {
            int g = groups++;
            up[g] = g;
            value[g] = v;
            size[g] = s;
            heap.add(new long[] {v, g});
            return g;
        }

        private int group(int id) {
            int g = where.get(id);
            while (up[g] != g) {
                up[g] = up[up[g]];
                g = up[g];
            }
            where.put(id, g);
            return g;
        }

        long open(int id, long x) {
            if (where.containsKey(id)) return -2;
            where.put(id, make(x - extra, 1)); // viz: open
            money += x;
            return 0;
        }

        long pay(int id, long x) {
            if (!where.containsKey(id)) return -1;
            int g = group(id);
            long now = value[g] + extra + x;
            if (now < 0) return -3;
            size[g]--;
            where.put(id, make(now - extra, 1));
            money += x;
            return now;
        }

        long close(int id) {
            if (!where.containsKey(id)) return -1;
            int g = group(id);
            long now = value[g] + extra;
            size[g]--;
            where.remove(id);
            money -= now;
            return now;
        }

        long bal(int id) {
            if (!where.containsKey(id)) return -1;
            return value[group(id)] + extra; // viz: bal
        }

        // returns the number of open wallets
        long bonus(long v) {
            extra += v;
            money += v * where.size(); // viz: bonus
            return where.size();
        }

        // returns {wallets raised, money added}
        long[] floor(long f) {
            long target = f - extra, raised = 0, added = 0;
            ArrayList<Integer> low = new ArrayList<>();
            while (!heap.isEmpty() && heap.peek()[0] < target) {
                long[] top = heap.poll();
                int g = (int) top[1];
                low.add(g);
                raised += size[g];
                added += size[g] * (target - top[0]);
            }
            if (raised > 0) {
                int fresh = make(target, raised); // viz: floor
                for (int g : low) up[g] = fresh;
            }
            money += added;
            return new long[] {raised, added};
        }

        long total() {
            return money;
        }
    }

    static String show(long r) {
        if (r == -1) return "UNKNOWN";
        if (r == -2) return "EXISTS";
        if (r == -3) return "LOW";
        return String.valueOf(r);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        WalletBook book = new WalletBook();
        for (int id = 1; id <= n; id++) book.open(id, in.nextLong()); // already open
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("TOTAL")) {
                out.append(book.total()).append('\n');
                continue;
            }
            long a = in.nextLong();
            if (op.equals("BONUS")) {
                out.append(book.bonus(a));
            } else if (op.equals("FLOOR")) {
                long[] r = book.floor(a);
                out.append(r[0]).append(' ').append(r[1]);
            } else if (op.equals("OPEN")) {
                long r = book.open((int) a, in.nextLong());
                out.append(r == 0 ? "OK" : show(r));
            } else if (op.equals("PAY")) {
                out.append(show(book.pay((int) a, in.nextLong())));
            } else if (op.equals("CLOSE")) {
                out.append(show(book.close((int) a)));
            } else {
                out.append(show(book.bal((int) a)));
            }
            out.append('\n');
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
