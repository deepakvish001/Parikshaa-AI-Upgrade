import java.io.*;
import java.util.*;

public class Main {
    static int[] cheapestFeast(int n, int P, int[] plates, int[] cost) {
        int top = 0;
        for (int p : plates) top = Math.max(top, p);
        top += P;
        int INF = 1000000000;
        int[] low = new int[top + 1];
        Arrays.fill(low, INF);
        low[0] = 0;
        for (int i = 0; i < n; i++) {
            for (int total = top; total >= plates[i]; total--)
                if (low[total - plates[i]] + cost[i] < low[total]) low[total] = low[total - plates[i]] + cost[i];
            int seen = low[P];  // viz: pack
        }
        int money = INF, got = -1;
        for (int total = P; total <= top; total++)
            if (low[total] < INF && low[total] <= money) {
                money = low[total];
                got = total;
            }
        if (got < 0) return new int[] {-1, -1};
        return new int[] {money, got};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int P = in.nextInt();
        int[] plates = new int[n], cost = new int[n];
        for (int i = 0; i < n; i++) {
            plates[i] = in.nextInt();
            cost[i] = in.nextInt();
        }
        int[] a = cheapestFeast(n, P, plates, cost);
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
