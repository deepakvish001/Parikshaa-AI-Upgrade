import java.io.*;
import java.util.*;

public class Main {
    // parent[i], km[i], mud[i] describe the road of village i = 2..n.
    static long longestRoute(int n, int[] parent, int[] km, int[] mud) {
        long[] anyFirst = new long[n + 1];
        long[] tarFirst = new long[n + 1];
        long best = 0;
        for (int i = n; i >= 2; i--) {
            int p = parent[i];
            long branch = km[i] + (mud[i] == 1 ? tarFirst[i] : anyFirst[i]);
            long partner = mud[i] == 1 ? tarFirst[p] : anyFirst[p];
            best = Math.max(best, branch + partner);  // viz: join
            anyFirst[p] = Math.max(anyFirst[p], branch);
            if (mud[i] == 0) tarFirst[p] = Math.max(tarFirst[p], branch);
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] parent = new int[n + 1];
        int[] km = new int[n + 1];
        int[] mud = new int[n + 1];
        for (int i = 2; i <= n; i++) {
            parent[i] = in.nextInt();
            km[i] = in.nextInt();
            mud[i] = in.nextInt();
        }
        System.out.println(longestRoute(n, parent, km, mud));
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
