import java.io.*;
import java.util.*;

public class Main {
    static long cheapestStands(int n, int[] cost, int[] parent) {
        long big = 1000000000000000L;
        long[] underStand = new long[n + 1], openSum = new long[n + 1], extra = new long[n + 1];
        long[] underNear = new long[n + 1], underFar = new long[n + 1];
        Arrays.fill(extra, big);
        long answer = 0;
        for (int v = n; v >= 1; v--) {
            long has = cost[v] + underStand[v];
            long byChild = Math.min(big, openSum[v] + extra[v]);
            long byParent = underNear[v];
            long far = Math.min(big, underFar[v]);  // viz: calc
            answer = Math.min(has, Math.min(byChild, far));
            if (v == 1) break;
            int p = parent[v];
            underStand[p] += Math.min(has, Math.min(byChild, byParent));
            openSum[p] += answer;
            extra[p] = Math.min(extra[p], has - answer);
            underNear[p] += Math.min(byChild, far);
            underFar[p] = Math.min(big, underFar[p] + byChild);
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] cost = new int[n + 1], parent = new int[n + 1];
        for (int i = 1; i <= n; i++) cost[i] = in.nextInt();
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        System.out.println(cheapestStands(n, cost, parent));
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
