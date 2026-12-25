import java.io.*;
import java.util.*;

public class Main {
    // Return the largest total strength of a set of herbs whose OR of codes is at most L.
    static long bestStrength(int L, int[] code, int[] strength) {
        long best = 0;
        for (int b = -1; b < 30; b++) {
            if (b >= 0 && (L >> b & 1) == 0) continue;
            int mask = b < 0 ? L : (L ^ (1 << b)) | ((1 << b) - 1);
            long total = 0;
            for (int i = 0; i < code.length; i++)
                if ((code[i] | mask) == mask) total += strength[i];  // viz: total
            best = Math.max(best, total);  // viz: keep
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int L = in.nextInt();
        int[] code = new int[n], strength = new int[n];
        for (int i = 0; i < n; i++) code[i] = in.nextInt();
        for (int i = 0; i < n; i++) strength[i] = in.nextInt();
        System.out.println(bestStrength(L, code, strength));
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
