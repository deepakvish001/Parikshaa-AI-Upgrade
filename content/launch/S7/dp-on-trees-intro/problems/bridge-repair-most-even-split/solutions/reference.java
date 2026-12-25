import java.io.*;
import java.util.*;

public class Main {
    // parent[i] for i = 2..n, people[i] for i = 1..n. Return {bridge, gap}.
    static long[] evenBridge(int n, int[] parent, int[] people) {
        long[] total = new long[n + 1];
        for (int v = 1; v <= n; v++) total[v] = people[v];
        for (int v = n; v >= 2; v--) {
            total[parent[v]] += total[v];  // viz: add
        }
        int best = 0;
        long gap = Long.MAX_VALUE;
        for (int v = 2; v <= n; v++) {
            long d = Math.abs(total[1] - 2 * total[v]);
            if (d < gap) {
                gap = d;
                best = v;
            }
        }
        return new long[] {best, gap};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] people = new int[n + 1];
        int[] parent = new int[n + 1];
        for (int i = 1; i <= n; i++) people[i] = in.nextInt();
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        long[] answer = evenBridge(n, parent, people);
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
