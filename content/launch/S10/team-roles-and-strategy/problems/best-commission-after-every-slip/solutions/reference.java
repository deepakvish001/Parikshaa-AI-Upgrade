import java.io.*;
import java.util.*;

public class Main {
    static int size;
    static int[] low, lazy;
    static long[] cheap;

    static void shift(int x, int delta) {
        int v = size + x - 1;
        low[v] += delta;
        lazy[v] += delta;
        while (v > 1) {
            if ((v & 1) == 0) {
                low[v + 1] += delta;
                lazy[v + 1] += delta;
            }
            v >>= 1;
            low[v] = Math.min(low[2 * v], low[2 * v + 1]) + lazy[v];
        }
    }

    static void put(int k, long key) {
        int v = size + k;
        cheap[v] = key;
        for (v >>= 1; v > 0; v >>= 1) cheap[v] = Math.min(cheap[2 * v], cheap[2 * v + 1]);
    }

    // slip i says: d[i] is the last usable slot, p[i] the commission. Return the n best totals.
    static long[] bestAfterEach(int[] d, int[] p) {
        int n = d.length;
        int[] due = new int[n], place = new int[n], upto = new int[n + 1], next = new int[n + 1];
        for (int i = 0; i < n; i++) {
            due[i] = Math.min(d[i], n);
            upto[due[i]]++;
        }
        for (int x = 1; x <= n; x++) {
            next[x] = upto[x - 1];
            upto[x] += upto[x - 1];
        }
        for (int i = 0; i < n; i++) place[i] = next[due[i]]++;
        size = 1;
        while (size < n) size *= 2;
        low = new int[2 * size];
        lazy = new int[2 * size];
        cheap = new long[2 * size];
        long none = Long.MAX_VALUE;
        Arrays.fill(low, 1000000000);
        Arrays.fill(cheap, none);
        for (int x = 1; x <= n; x++) low[size + x - 1] = x;
        for (int v = size - 1; v > 0; v--) low[v] = Math.min(low[2 * v], low[2 * v + 1]);
        long total = 0;
        long[] answers = new long[n];
        for (int i = 0; i < n; i++) {
            total += p[i];
            put(place[i], p[i] * 100000L + i);
            shift(due[i], -1);
            if (low[1] < 0) {
                int v = 1, want = 0;
                while (v < size) {
                    want -= lazy[v];
                    v *= 2;
                    if (low[v] >= want) v++;
                }
                long best = none;
                for (int l = size, r = size + upto[v - size + 1]; l < r; l >>= 1, r >>= 1) {
                    if ((l & 1) == 1) best = Math.min(best, cheap[l++]);
                    if ((r & 1) == 1) best = Math.min(best, cheap[--r]);
                }
                int out = (int) (best % 100000);
                total -= p[out];
                put(place[out], none);
                shift(due[out], 1);
            }
            answers[i] = total;  // viz: slip
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] d = new int[n], p = new int[n];
        for (int i = 0; i < n; i++) {
            d[i] = in.nextInt();
            p[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long x : bestAfterEach(d, p)) out.append(x).append('\n');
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
