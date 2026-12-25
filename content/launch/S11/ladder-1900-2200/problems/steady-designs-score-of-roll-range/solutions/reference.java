import java.io.*;
import java.util.*;

public class Main {
    static int[] times, at;
    static int score;

    static void add(int design) {
        int t = ++times[design];
        at[t]++;
        if (t == score + 1 && at[t] >= t) score = t;  // viz: rise
    }

    static void drop(int design) {
        int t = times[design]--;
        at[t]--;
        if (t == score && at[t] < t) score--;
    }

    // c[1..n] are the designs, queries holds {l, r}. Return one score a query.
    static int[] steadyScores(int n, int[] c, int[][] queries) {
        int q = queries.length;
        int block = Math.max(1, (int) (n / Math.sqrt(q)));
        long[] by = new long[q];
        for (int k = 0; k < q; k++) {
            long b = queries[k][0] / block;
            long second = (b & 1) == 1 ? n - queries[k][1] : queries[k][1];
            by[k] = (b * 100000 + second) * 100000 + k;
        }
        Arrays.sort(by);
        times = new int[n + 1];
        at = new int[n + 2];
        score = 0;
        int[] answer = new int[q];
        int left = 1, right = 0;
        for (long key : by) {
            int k = (int) (key % 100000);
            int l = queries[k][0], r = queries[k][1];
            while (left > l) add(c[--left]);
            while (right < r) add(c[++right]);
            while (left < l) drop(c[left++]);
            while (right > r) drop(c[right--]);
            answer[k] = score;  // viz: ask
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] c = new int[n + 1];
        for (int i = 1; i <= n; i++) c[i] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int[] p : queries) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int a : steadyScores(n, c, queries)) out.append(a).append('\n');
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
