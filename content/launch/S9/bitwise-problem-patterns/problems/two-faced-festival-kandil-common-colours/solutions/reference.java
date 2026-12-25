import java.io.*;
import java.util.*;

public class Main {
    // f[i] and b[i] are the two codes of lantern i. Return {glow, turns}.
    static int[] bestGlow(int n, int[] f, int[] b) {
        int glow = 0;
        for (int bit = 29; bit >= 0; bit--) {
            int want = glow | (1 << bit);
            boolean ok = true;
            for (int i = 0; i < n && ok; i++) ok = (f[i] & want) == want || (b[i] & want) == want;
            if (ok) glow = want;  // viz: try
        }
        int turns = 0;
        for (int i = 0; i < n; i++) if ((f[i] & glow) != glow) turns++;
        return new int[] {glow, turns};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] f = new int[n], b = new int[n];
        for (int i = 0; i < n; i++) f[i] = in.nextInt();
        for (int i = 0; i < n; i++) b[i] = in.nextInt();
        int[] answer = bestGlow(n, f, b);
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
