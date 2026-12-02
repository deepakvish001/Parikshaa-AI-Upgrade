import java.io.*;
import java.util.*;

// Mistake: keeps the running total in an int. Above n = 84000 or so the count passes 2^31 - 1
// and the int wraps around to a negative number.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[] ns = new int[q];
        int N = 1;
        for (int i = 0; i < q; i++) {
            ns[i] = in.nextInt();
            N = Math.max(N, ns[i]);
        }
        int[] phi = new int[N + 1];
        for (int b = 0; b <= N; b++) phi[b] = b;
        for (int p = 2; p <= N; p++)
            if (phi[p] == p)
                for (int m = p; m <= N; m += p) phi[m] -= phi[m] / p;
        int[] pre = new int[N + 1];
        for (int b = 2; b <= N; b++) pre[b] = pre[b - 1] + phi[b];
        StringBuilder out = new StringBuilder();
        for (int n : ns) out.append(pre[n]).append('\n');
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
