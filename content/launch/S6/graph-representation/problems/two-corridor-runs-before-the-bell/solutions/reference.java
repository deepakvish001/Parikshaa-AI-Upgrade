import java.io.*;
import java.util.*;

public class Main {
    // corridor i joins a[i] and b[i] and takes w[i] seconds. Return the allowed rounds.
    static long countRounds(int n, int t, int[] a, int[] b, int[] w) {
        int[] size = new int[n + 1];
        for (int i = 0; i < a.length; i++) {
            size[a[i]]++;
            size[b[i]]++;
        }
        int[][] times = new int[n + 1][];
        for (int r = 1; r <= n; r++) times[r] = new int[size[r]];
        for (int i = 0; i < a.length; i++) {
            times[a[i]][--size[a[i]]] = w[i];
            times[b[i]][--size[b[i]]] = w[i];
        }
        long answer = 0;
        for (int room = 1; room <= n; room++) {
            int[] mine = times[room];
            Arrays.sort(mine);
            int low = 0, high = mine.length - 1;
            while (low < high) {
                if (mine[low] + mine[high] <= t) {
                    answer += high - low;
                    low++;  // viz: move
                } else {
                    high--;  // viz: drop
                }
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), t = in.nextInt();
        int[] a = new int[m], b = new int[m], w = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        System.out.println(countRounds(n, t, a, b, w));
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
