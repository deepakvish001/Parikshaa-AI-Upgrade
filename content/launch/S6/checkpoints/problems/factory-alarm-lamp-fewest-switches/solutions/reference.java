import java.io.*;
import java.util.*;

public class Main {
    // up[i] for i = 2..n; kind.charAt(0) is about part 1. Return {value, flips}.
    static int[] fewestSwitches(int n, int[] up, String kind) {
        final int FAR = 1000000000;
        int[] total0 = new int[n + 1], total1 = new int[n + 1];
        int[] least0 = new int[n + 1], least1 = new int[n + 1];
        Arrays.fill(least0, FAR);
        Arrays.fill(least1, FAR);
        int zero = 0, one = 0;
        for (int v = n; v >= 1; v--) {
            char c = kind.charAt(v - 1);
            if (c == 'A') { zero = least0[v]; one = total1[v]; }
            else if (c == 'O') { zero = total0[v]; one = least1[v]; }
            else { zero = c == '0' ? 0 : 1; one = 1 - zero; }
            if (v > 1) {
                int p = up[v];
                total0[p] += zero;  // viz: give
                total1[p] += one;
                least0[p] = Math.min(least0[p], zero);
                least1[p] = Math.min(least1[p], one);
            }
        }
        if (zero == 0) return new int[] {0, one};
        return new int[] {1, zero};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] up = new int[n + 1];
        for (int i = 2; i <= n; i++) up[i] = in.nextInt();
        int[] a = fewestSwitches(n, up, in.next());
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
