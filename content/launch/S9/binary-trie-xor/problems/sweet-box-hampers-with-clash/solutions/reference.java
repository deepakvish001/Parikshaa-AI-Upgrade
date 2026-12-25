import java.io.*;
import java.util.*;

public class Main {
    static long livelyHampers(int n, int k, int[] a) {
        int[] child = new int[4200200];
        int[] latest = new int[2100100];
        int used = 1, best = 0;
        long total = 0;
        for (int r = 1; r <= n; r++) {
            int value = a[r - 1];
            int node = 0, partner = 0;
            for (int b = 20; b >= 0; b--) {
                int bit = (value >> b) & 1;
                if (((k >> b) & 1) == 1) {
                    node = child[2 * node + 1 - bit];
                } else {
                    partner = Math.max(partner, latest[child[2 * node + 1 - bit]]);
                    node = child[2 * node + bit];
                }
                if (node == 0) break;
            }
            if (node != 0) partner = Math.max(partner, latest[node]);
            if (partner > best) {
                best = partner;  // viz: raise
            }
            total += best;  // viz: add
            node = 0;
            for (int b = 20; b >= 0; b--) {
                int slot = 2 * node + ((value >> b) & 1);
                if (child[slot] == 0) child[slot] = used++;
                node = child[slot];
                latest[node] = r;
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(livelyHampers(n, k, a));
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
