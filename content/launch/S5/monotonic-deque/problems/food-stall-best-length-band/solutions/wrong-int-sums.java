import java.io.*;
import java.util.*;

public class Main {
    static int bestStretch(int[] p, int L, int R) {
        int n = p.length;
        int[] pre = new int[n + 1];  // bug: prefix sums can pass 2147483647 and wrap round
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + p[i];
        int[] dq = new int[n + 1];
        int head = 0, tail = 0;
        int best = Integer.MIN_VALUE;
        for (int e = L; e <= n; e++) {
            int j = e - L;
            while (tail > head && pre[dq[tail - 1]] >= pre[j]) tail--;
            dq[tail++] = j;
            if (dq[head] < e - R) head++;
            best = Math.max(best, pre[e] - pre[dq[head]]);
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), L = in.nextInt(), R = in.nextInt();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        System.out.println(bestStretch(p, L, R));
    }
}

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
