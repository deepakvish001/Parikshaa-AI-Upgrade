import java.io.*;
import java.util.*;

public class Main {
    // pairs[i] = {a, b}. Return {evenings, remaining}.
    static int[] nightShift(int n, int k, int[][] pairs) {
        List<List<Integer>> friends = new ArrayList<>();
        for (int i = 0; i <= n; i++) friends.add(new ArrayList<>());
        for (int[] p : pairs) {
            friends.get(p[0]).add(p[1]);
            friends.get(p[1]).add(p[0]);
        }
        int[] degree = new int[n + 1];
        List<Integer> leaving = new ArrayList<>();
        for (int v = 1; v <= n; v++) {
            degree[v] = friends.get(v).size();
            if (degree[v] < k) leaving.add(v);
        }
        int evenings = 0, gone = 0;
        while (!leaving.isEmpty()) {
            evenings++;
            gone += leaving.size();
            List<Integer> later = new ArrayList<>();
            for (int v : leaving)
                for (int f : friends.get(v)) {
                    degree[f]--;  // viz: lose
                    if (degree[f] == k - 1) later.add(f);
                }
            leaving = later;
        }
        return new int[] {evenings, n - gone};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[][] pairs = new int[m][2];
        for (int[] p : pairs) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        int[] a = nightShift(n, k, pairs);
        System.out.println(a[0] + " " + a[1]);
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
