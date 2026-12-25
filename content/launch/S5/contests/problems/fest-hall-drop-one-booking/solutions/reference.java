import java.io.*;
import java.util.*;

public class Main {
    static int best, who;

    static void offer(int length, int booking) {
        if (length > best || (length == best && booking < who)) {
            best = length;
            who = booking;
        }
    }

    // s[i] and e[i] are the times of booking i + 1. Return {length, booking}.
    static int[] bestCancel(int n, int T, int[] s, int[] e) {
        long[] order = new long[n];
        for (int i = 0; i < n; i++) order[i] = (long) s[i] * 1000000 + i;
        Arrays.sort(order);
        best = 0;
        who = 1;
        int top = 0, second = 0, owner = -1;
        for (int k = 0; k < n; k++) {
            int i = (int) (order[k] % 1000000);
            int after = k + 1 < n ? (int) (order[k + 1] / 1000000) : T;
            offer(after - top, i + 1);  // viz: skip
            offer(s[i] - top, 1);
            if (owner >= 0) offer(s[i] - second, owner + 1);
            if (e[i] > top) {
                second = top;
                top = e[i];
                owner = i;
            } else if (e[i] > second) {
                second = e[i];
            }
        }
        offer(T - top, 1);
        offer(T - second, owner + 1);  // viz: last
        return new int[] {best, who};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), T = in.nextInt();
        int[] s = new int[n], e = new int[n];
        for (int i = 0; i < n; i++) {
            s[i] = in.nextInt();
            e[i] = in.nextInt();
        }
        int[] answer = bestCancel(n, T, s, e);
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
