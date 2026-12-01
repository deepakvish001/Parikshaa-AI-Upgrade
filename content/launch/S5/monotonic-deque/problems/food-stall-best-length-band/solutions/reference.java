import java.io.*;
import java.util.*;

public class Main {
    // pre[i] = p[0] + ... + p[i - 1]. The stretch of days j + 1 .. e (1-based) earns pre[e] - pre[j],
    // and its length e - j must be between L and R, so j runs over e - R .. e - L.
    // For each end e, take the smallest pre[j] in that window. The deque is an int array with head and
    // tail, holding j with rising pre[j].
    static long bestStretch(long[] p, int L, int R) {
        int n = p.length;
        long[] pre = new long[n + 1];
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + p[i];
        int[] dq = new int[n + 1];
        int head = 0, tail = 0;
        long best = Long.MIN_VALUE;
        for (int e = L; e <= n; e++) {
            int j = e - L;  // the newest start allowed for this end
            while (tail > head && pre[dq[tail - 1]] >= pre[j]) tail--;
            dq[tail++] = j;  // viz: push
            if (dq[head] < e - R) head++;  // that start would make the stretch longer than R days
            long cand = pre[e] - pre[dq[head]];  // viz: take
            best = Math.max(best, cand);
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), L = in.nextInt(), R = in.nextInt();
        long[] p = new long[n];
        for (int i = 0; i < n; i++) p[i] = in.nextLong();
        System.out.println(bestStretch(p, L, R));
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
