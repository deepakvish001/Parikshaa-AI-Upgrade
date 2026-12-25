import java.io.*;
import java.util.*;

public class Main {
    static int bestJoy(int n, int B, int[] cost, int[] joy) {
        int[] best = new int[B + 1];
        Arrays.fill(best, -1000000000);
        best[0] = 0;
        for (int i = 0; i < n; i++) {
            for (int spent = B; spent >= cost[i]; spent--) {
                if (best[spent - cost[i]] + joy[i] > best[spent]) best[spent] = best[spent - cost[i]] + joy[i];
            }
            int now = best[B];  // viz: place
        }
        return best[B] >= 0 ? best[B] : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int B = in.nextInt();
        int[] cost = new int[n], joy = new int[n];
        for (int i = 0; i < n; i++) {
            cost[i] = in.nextInt();
            joy[i] = in.nextInt();
        }
        System.out.println(bestJoy(n, B, cost, joy));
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
