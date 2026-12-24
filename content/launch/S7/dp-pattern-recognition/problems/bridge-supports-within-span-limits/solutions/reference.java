import java.io.*;
import java.util.*;

public class Main {
    // cost[i] is the price of a support at metre i, 1 <= i < n. Return {cost, spans}.
    static long[] buildBridge(int n, int low, int high, long[] cost) {
        long[] money = new long[n + 1];
        int[] spans = new int[n + 1];
        Arrays.fill(money, -1);
        money[0] = 0;
        int[] q = new int[n + 1];
        int head = 0, tail = 0;
        for (int i = low; i <= n; i++) {
            int j = i - low;
            if (money[j] >= 0) {
                while (tail > head && (money[q[tail - 1]] > money[j] || (money[q[tail - 1]] == money[j] && spans[q[tail - 1]] >= spans[j]))) tail--;
                q[tail++] = j;
            }
            while (head < tail && q[head] < i - high) head++;
            if (head < tail) {
                money[i] = money[q[head]] + (i < n ? cost[i] : 0);  // viz: place
                spans[i] = spans[q[head]] + 1;
            }
        }
        return new long[] {money[n], spans[n]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int low = in.nextInt();
        int high = in.nextInt();
        long[] cost = new long[n + 1];
        for (int i = 1; i < n; i++) cost[i] = in.nextLong();
        long[] answer = buildBridge(n, low, high, cost);
        System.out.println(answer[0] < 0 ? "-1" : answer[0] + " " + answer[1]);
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
