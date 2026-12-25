import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest possible sum of merge days.
    static long minTotalDays(int[] d, int[] g, int[] need, int[] r) {
        int n = d.length;
        int size = 1 << n;
        int[] one = new int[size], two = new int[size];
        for (int t = 0; t < r.length; t++) {
            if (need[t] == 1) one[r[t]]++;
            else two[r[t]]++;
        }
        for (int bit = 0; bit < n; bit++)
            for (int s = 0; s < size; s++)
                if ((s >> bit & 1) == 1) {
                    one[s] += one[s ^ (1 << bit)];
                    two[s] += two[s ^ (1 << bit)];
                }
        int[] waiting = new int[size];
        for (int done = 0; done < size; done++) {
            int outside = size - 1 - done;
            int total = one[outside] + two[outside];
            for (int i = 0; i < n; i++)
                if ((done >> i & 1) == 1) total += two[outside | (1 << i)] - two[outside];
            waiting[done] = total;
        }
        final long FAR = 1L << 62;
        long[] best = new long[size];
        Arrays.fill(best, FAR);
        best[0] = 0;
        for (int done = 0; done + 1 < size; done++) {
            if (best[done] == FAR) continue;
            long pending = waiting[done];  // viz: state
            for (int i = 0; i < n; i++) {
                if ((done >> i & 1) == 1 || (g[i] & done) != g[i]) continue;
                long value = best[done] + d[i] * pending;
                int next = done | (1 << i);
                if (value < best[next]) best[next] = value;
            }
        }
        return best[size - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] d = new int[n], g = new int[n], need = new int[m], r = new int[m];
        for (int i = 0; i < n; i++) d[i] = in.nextInt();
        for (int i = 0; i < n; i++) g[i] = in.nextInt();
        for (int t = 0; t < m; t++) {
            need[t] = in.nextInt();
            r[t] = in.nextInt();
        }
        System.out.println(minTotalDays(d, g, need, r));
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
