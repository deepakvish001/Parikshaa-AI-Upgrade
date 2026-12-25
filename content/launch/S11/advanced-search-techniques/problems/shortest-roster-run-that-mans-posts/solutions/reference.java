import java.io.*;
import java.util.*;

public class Main {
    static int size;
    static int[] low, lazy;

    static void add(int count, int value) {
        if (count == 0) return;
        int k = size + count - 1;
        low[k] += value;
        lazy[k] += value;
        while (k > 1) {
            if ((k & 1) == 1) {
                low[k - 1] += value;
                lazy[k - 1] += value;
            }
            k >>= 1;
            low[k] = Math.min(low[2 * k], low[2 * k + 1]) + lazy[k];
        }
    }

    // Return {length, start} with start from 1, or {-1} when no block works.
    static int[] shortestRun(int[] s, int[] r) {
        int[] need = r.clone();
        Arrays.sort(need);
        int m = need.length, n = s.length;
        size = 1;
        while (size < m) size *= 2;
        low = new int[2 * size];
        lazy = new int[2 * size];
        Arrays.fill(low, 1000000000);
        for (int j = 0; j < m; j++) low[size + j] = j - m;
        for (int k = size - 1; k > 0; k--) low[k] = Math.min(low[2 * k], low[2 * k + 1]);
        int[] able = new int[n];
        for (int i = 0; i < n; i++) {
            int a = 0, b = m;
            while (a < b) {
                int mid = (a + b) / 2;
                if (need[mid] <= s[i]) a = mid + 1;
                else b = mid;
            }
            able[i] = a;
        }
        int[] best = {-1};
        int left = 0;
        for (int right = 0; right < n; right++) {
            add(able[right], 1);
            while (low[1] >= 0) {
                int length = right - left + 1;
                if (best.length == 1 || length < best[0]) best = new int[] {length, left + 1};
                add(able[left], -1);  // viz: shrink
                left++;
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] s = new int[n], r = new int[m];
        for (int i = 0; i < n; i++) s[i] = in.nextInt();
        for (int i = 0; i < m; i++) r[i] = in.nextInt();
        int[] best = shortestRun(s, r);
        System.out.println(best.length == 1 ? "-1" : best[0] + " " + best[1]);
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
