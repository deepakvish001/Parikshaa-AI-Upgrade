import java.io.*;
import java.util.*;

public class Main {
    static int bestJoy(int n, int b, int v, int[] cost, int[] joy) {
        int[] plain = new int[b + 1], used = new int[b + 1];
        for (int i = 0; i < n; i++) {
            int c = cost[i], j = joy[i];
            for (int money = b; money >= 0; money--) {
                int top = used[money];
                if (c <= v) top = Math.max(top, plain[money] + j);
                if (c <= money) {
                    top = Math.max(top, used[money - c] + j);
                    plain[money] = Math.max(plain[money], plain[money - c] + j);
                }
                used[money] = top;
            }  // viz: activity
        }
        return Math.max(plain[b], used[b]);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), b = in.nextInt(), v = in.nextInt();
        int[] cost = new int[n], joy = new int[n];
        for (int i = 0; i < n; i++) {
            cost[i] = in.nextInt();
            joy[i] = in.nextInt();
        }
        System.out.println(bestJoy(n, b, v, cost, joy));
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
