import java.io.*;
import java.util.*;

public class Main {
    // draws[0] is r_(k+1). Each query is {t, f}. Return the answers.
    static int[] framePhotos(int n, int k, int[] draws, int[][] queries) {
        List<List<Integer>> history = new ArrayList<>();
        for (int f = 0; f <= k; f++) {
            history.add(new ArrayList<>());
            if (f > 0) history.get(f).add(f);
        }
        for (int i = k + 1; i <= n; i++) {
            int p = draws[i - k - 1] % i + 1;  // viz: arrive
            if (p <= k) history.get(p).add(i);  // viz: show
        }
        int[] answers = new int[queries.length];
        for (int j = 0; j < queries.length; j++) {
            List<Integer> list = history.get(queries[j][1]);
            int at = Collections.binarySearch(list, queries[j][0]);
            int seen = at >= 0 ? at + 1 : -at - 1;
            answers[j] = seen > 0 ? list.get(seen - 1) : 0;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), q = in.nextInt();
        int[] draws = new int[n - k];
        for (int i = 0; i < n - k; i++) draws[i] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int i = 0; i < q; i++) {
            queries[i][0] = in.nextInt();
            queries[i][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int a : framePhotos(n, k, draws, queries)) out.append(a).append('\n');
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
