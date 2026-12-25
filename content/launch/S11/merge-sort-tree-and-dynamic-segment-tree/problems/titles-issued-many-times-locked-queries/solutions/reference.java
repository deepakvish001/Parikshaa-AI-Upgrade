import java.io.*;
import java.util.*;

public class Main {
    static int[] join(int[] a, int[] b) {
        int[] c = new int[a.length + b.length];
        for (int i = 0, j = 0, t = 0; t < c.length; t++) c[t] = j >= b.length || (i < a.length && a[i] <= b[j]) ? a[i++] : b[j++];
        return c;
    }

    static int atLeast(int[] a, int value) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (a[mid] < value) lo = mid + 1;
            else hi = mid;
        }
        return a.length - lo;
    }

    // asks[j] is a locked pair {x, y}. Return the answers in order.
    static int[] popularTitles(int[] titles, int m, int[][] asks) {
        int n = titles.length, size = 1;
        while (size < n) size *= 2;
        int[][] enough = new int[2 * size][0], more = new int[2 * size][0];
        HashMap<Integer, ArrayList<Integer>> where = new HashMap<>();
        for (int i = 1; i <= n; i++) {
            ArrayList<Integer> at = where.computeIfAbsent(titles[i - 1], key -> new ArrayList<>());
            at.add(i);
            int k = at.size();
            enough[size + i - 1] = new int[] {k >= m ? at.get(k - m) : 0};
            more[size + i - 1] = new int[] {k > m ? at.get(k - m - 1) : 0};
        }
        for (int v = size - 1; v > 0; v--) {
            enough[v] = join(enough[2 * v], enough[2 * v + 1]);
            more[v] = join(more[2 * v], more[2 * v + 1]);
        }
        int last = 0;
        int[] out = new int[asks.length];
        for (int t = 0; t < asks.length; t++) {
            int l = asks[t][0] ^ last, r = asks[t][1] ^ last;
            last = 0;
            ArrayList<Integer> nodes = new ArrayList<>();
            for (int a = l - 1 + size, b = r + size; a < b; a /= 2, b /= 2) {
                if ((a & 1) == 1) nodes.add(a++);
                if ((b & 1) == 1) nodes.add(--b);
            }
            for (int v : nodes) {
                last += atLeast(enough[v], l);
                last -= atLeast(more[v], l);  // viz: block
            }
            out[t] = last;  // viz: say
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt(), m = in.nextInt();
        int[] titles = new int[n];
        for (int i = 0; i < n; i++) titles[i] = in.nextInt();
        int[][] asks = new int[q][2];
        for (int[] a : asks) {
            a[0] = in.nextInt();
            a[1] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int a : popularTitles(titles, m, asks)) sb.append(a).append('\n');
        System.out.print(sb);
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
