import java.io.*;
import java.util.*;

public class Main {
    // Arrays are 1-indexed; parent[i] and length[i] are set for i >= 2. Return {branch, cost}.
    static long[] bestBranch(int[] crates, int[] parent, int[] length) {
        int n = crates.length - 1;
        long[] far = new long[n + 1], cost = new long[n + 1], sub = new long[n + 1];
        for (int v = 1; v <= n; v++) sub[v] = crates[v];
        for (int v = 2; v <= n; v++) {
            far[v] = far[parent[v]] + length[v];
            cost[1] += crates[v] * far[v];
        }
        for (int v = n; v >= 2; v--) sub[parent[v]] += sub[v];
        int best = 1;
        for (int v = 2; v <= n; v++) {
            cost[v] = cost[parent[v]] + length[v] * (sub[1] - 2 * sub[v]);
            if (cost[v] < cost[best]) best = v;  // viz: move
        }
        return new long[] {best, cost[best]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] crates = new int[n + 1], parent = new int[n + 1], length = new int[n + 1];
        for (int i = 1; i <= n; i++) crates[i] = in.nextInt();
        for (int i = 2; i <= n; i++) {
            parent[i] = in.nextInt();
            length[i] = in.nextInt();
        }
        long[] answer = bestBranch(crates, parent, length);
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
