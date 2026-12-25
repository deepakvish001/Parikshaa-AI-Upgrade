import java.io.*;
import java.util.*;

public class Main {
    static int pairsWithout(long[] items, long S, int skip) {
        int low = 0, high = items.length - 1, made = 0;
        while (true) {
            if (low == skip) low++;
            if (high == skip) high--;
            if (low >= high) return made;
            if (items[low] + items[high] <= S) {
                made++;
                low++;
            }
            high--;
        }
    }
    static int minThreads(int n, int S, int[] p, int[] w) {
        int[] head = new int[n + 1], next = new int[n + 1], count = new int[n + 1];
        long[] value = new long[n + 1];
        int threads = 0;
        for (int v = n; v >= 1; v--) {
            int size = count[v];
            long[] items = new long[size];
            int k = 0;
            for (int c = head[v]; c != 0; c = next[c]) items[k++] = value[c];
            Arrays.sort(items);
            int most = pairsWithout(items, S, -1);
            long up = 0;
            if (v > 1 && size > 0 && pairsWithout(items, S, size - 1) == most) {
                int low = 0, high = size - 1;
                while (low < high) {
                    int mid = (low + high) / 2;
                    if (pairsWithout(items, S, mid) == most) high = mid;
                    else low = mid + 1;
                }
                up = items[low];
                threads += size - 1 - most;
            } else {
                threads += size - most;
            }
            if (v > 1) {
                long length = up + w[v];
                if (length > S) {
                    threads++;
                    length = w[v];
                }
                value[v] = length;
                next[v] = head[p[v]];
                head[p[v]] = v;
                count[p[v]]++;  // viz: point
            }
        }
        return threads;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), S = in.nextInt();
        int[] p = new int[n + 1], w = new int[n + 1];
        for (int i = 2; i <= n; i++) {
            p[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        System.out.println(minThreads(n, S, p, w));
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
