import java.io.*;
import java.util.*;

public class Main {
    // Return {asha, bala, first, second} for s = 1..n.
    static int[] ringOutcomes(int n, int[] a, int[] b) {
        boolean[] winA = new boolean[n + 1];
        boolean[] winB = new boolean[n + 1];
        int[] out = new int[4];
        for (int s = 1; s <= n; s++) {
            for (int x : a) if (x <= s && !winB[s - x]) winA[s] = true;
            for (int x : b) if (x <= s && !winA[s - x]) winB[s] = true;
            int kind = winA[s] ? (winB[s] ? 2 : 0) : (winB[s] ? 1 : 3);
            out[kind]++;  // viz: s
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[in.nextInt()];
        for (int i = 0; i < a.length; i++) a[i] = in.nextInt();
        int[] b = new int[in.nextInt()];
        for (int i = 0; i < b.length; i++) b[i] = in.nextInt();
        int[] out = ringOutcomes(n, a, b);
        System.out.println(out[0] + " " + out[1] + " " + out[2] + " " + out[3]);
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
