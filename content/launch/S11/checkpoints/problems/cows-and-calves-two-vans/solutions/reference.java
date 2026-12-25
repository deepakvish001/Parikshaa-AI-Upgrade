import java.io.*;
import java.util.*;

public class Main {
    // pair j is animals a[j] and b[j] (0-based). Return {ways, smallest difference}.
    static int[] splitWays(int[] w, int[] a, int[] b) {
        int n = w.length;
        int[] reach = w.clone();
        for (int j = 0; j < a.length; j++) {
            reach[a[j]] = Math.max(reach[a[j]], w[b[j]]);
            reach[b[j]] = Math.max(reach[b[j]], w[a[j]]);
        }
        long[] order = new long[n];
        for (int i = 0; i < n; i++) order[i] = (long) w[i] * 131072 + i;
        Arrays.sort(order);
        int ways = 0, best = -1, top = 0;
        for (int k = 0; k + 1 < n; k++) {
            top = Math.max(top, reach[(int) (order[k] % 131072)]);
            boolean good = order[k + 1] / 131072 > top;  // viz: cut
            if (good) {
                ways++;
                int diff = Math.abs(2 * (k + 1) - n);
                if (best < 0 || diff < best) best = diff;
            }
        }
        return new int[] {ways, best};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] w = new int[n], a = new int[m], b = new int[m];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        for (int j = 0; j < m; j++) {
            a[j] = in.nextInt() - 1;
            b[j] = in.nextInt() - 1;
        }
        int[] answer = splitWays(w, a, b);
        System.out.println(answer[0] + " " + answer[1]);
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
