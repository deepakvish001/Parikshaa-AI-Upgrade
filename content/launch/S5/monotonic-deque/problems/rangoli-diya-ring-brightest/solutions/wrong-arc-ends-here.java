import java.io.*;
import java.util.*;

public class Main {
    static int[] arcMax(int[] b, int k) {
        int n = b.length;
        int[] best = new int[n];
        int[] dq = new int[n + k];
        int head = 0, tail = 0;
        for (int i = 0; i < n + k - 1; i++) {
            while (tail > head && b[dq[tail - 1] % n] <= b[i % n]) tail--;
            dq[tail++] = i;
            if (dq[head] <= i - k) head++;
            if (i >= k - 1) best[i % n] = b[dq[head] % n];  // bug: files the arc under the diya where it ends, not where it starts
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] b = new int[n];
        for (int i = 0; i < n; i++) b[i] = in.nextInt();
        int[] best = arcMax(b, k);
        StringBuilder out = new StringBuilder();
        for (int s = 0; s < n; s++) {
            if (s > 0) out.append(' ');
            out.append(best[s]);
        }
        System.out.println(out);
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
