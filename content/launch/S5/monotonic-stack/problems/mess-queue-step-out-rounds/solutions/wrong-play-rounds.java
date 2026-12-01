import java.io.*;
import java.util.*;

public class Main {
    // Plays the rounds one by one on an array: correct, but each round costs O(n), and a line like
    // 100 1 2 3 ... needs about n rounds, so this is O(n^2).
    static int roundsToSettle(int[] h) {
        int n = h.length, rounds = 0;
        int[] cur = h.clone();
        while (true) {
            int[] keep = new int[n];
            int m = 0;
            keep[m++] = cur[0];
            for (int i = 1; i < n; i++) if (cur[i] >= cur[i - 1]) keep[m++] = cur[i];
            if (m == n) break;
            cur = Arrays.copyOf(keep, m);
            n = m;
            rounds++;
        }
        return rounds;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] h = new int[n];
            for (int i = 0; i < n; i++) h[i] = in.nextInt();
            out.append(roundsToSettle(h)).append('\n');
        }
        System.out.print(out);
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
}
