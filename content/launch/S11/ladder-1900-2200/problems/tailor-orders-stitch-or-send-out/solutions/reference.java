import java.io.*;
import java.util.*;

public class Main {
    static long minCost(int n, int[] t, int[] w, int[] f) {
        Integer[] order = new Integer[n];
        int total = 0;
        for (int i = 0; i < n; i++) {
            order[i] = i;
            total += t[i];
        }
        Arrays.sort(order, (x, y) -> Integer.compare(t[x] * w[y], t[y] * w[x]));
        long[] best = new long[total + 1];
        Arrays.fill(best, 1000000000000000000L);
        best[0] = 0;
        int used = 0;
        for (int i : order) {
            used += t[i];
            for (int hour = used; hour >= 0; hour--) {
                long value = best[hour] + f[i];
                if (hour >= t[i]) value = Math.min(value, best[hour - t[i]] + (long) w[i] * hour);
                best[hour] = value;  // viz: order
            }
        }
        long answer = best[0];
        for (long value : best) answer = Math.min(answer, value);
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] t = new int[n], w = new int[n], f = new int[n];
        for (int i = 0; i < n; i++) {
            t[i] = in.nextInt();
            w[i] = in.nextInt();
            f[i] = in.nextInt();
        }
        System.out.println(minCost(n, t, w, f));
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
