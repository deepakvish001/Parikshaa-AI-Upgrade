import java.io.*;
import java.util.*;

public class Main {
    static long seed = 505;

    static int rnd(int m) {  // a small fixed random generator: a random index in 0..m-1
        seed = seed * 6364136223846793005L + 1442695040888963407L;
        return (int) Long.remainderUnsigned(seed >>> 33, m);
    }

    // Keys are kept in two parallel arrays: dist[i] (64-bit, up to 3 * 10^9) and pos[i].
    static long[] dist;
    static int[] pos;

    // Compares key i with the key (vd, vp): negative, zero or positive, by distance then position.
    static int cmp(int i, long vd, int vp) {
        if (dist[i] != vd) return dist[i] < vd ? -1 : 1;
        return Integer.compare(pos[i], vp);
    }

    static void swapKeys(int i, int j) {
        long td = dist[i]; dist[i] = dist[j]; dist[j] = td;
        int tp = pos[i]; pos[i] = pos[j]; pos[j] = tp;
    }

    // Quickselect on keys: afterwards index idx holds the key that sorting would put there, every
    // key left of idx is <= it and every key right of it is >= it. Random pivot, three-way partition.
    static void selectKey(int idx) {
        int lo = 0, hi = dist.length - 1;
        while (lo < hi) {
            int r = lo + rnd(hi - lo + 1);
            long vd = dist[r];
            int vp = pos[r];
            int lt = lo, i = lo, gt = hi;
            while (i <= gt) {
                int c = cmp(i, vd, vp);
                if (c < 0) swapKeys(lt++, i++);
                else if (c > 0) swapKeys(i, gt--);
                else i++;
            }
            if (idx < lt) {
                hi = lt - 1;  // viz: left
            } else if (idx <= gt) {
                return;  // viz: found
            } else {
                lo = gt + 1;  // viz: right
            }
        }
    }

    // The k stalls nearest to home h, ordered by (distance, position).
    static int[] closestK(int[] p, int h, int k) {
        int n = p.length;
        dist = new long[n];
        pos = p.clone();
        for (int i = 0; i < n; i++) {
            dist[i] = Math.abs((long) p[i] - h);  // viz: key
            // cast to long before subtracting: the distance reaches 3 * 10^9
        }
        selectKey(k - 1);
        // Sort only the k chosen keys, by (distance, position), through an index array.
        Integer[] ord = new Integer[k];
        for (int i = 0; i < k; i++) ord[i] = i;
        Arrays.sort(ord, (x, y) -> dist[x] != dist[y] ? Long.compare(dist[x], dist[y]) : Integer.compare(pos[x], pos[y]));
        int[] res = new int[k];
        for (int i = 0; i < k; i++) res[i] = pos[ord[i]];  // viz: pick
        return res;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), h = in.nextInt(), k = in.nextInt();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        int[] res = closestK(p, h, k);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < k; i++) {
            if (i > 0) out.append(' ');
            out.append(res[i]);
        }
        out.append('\n');
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
