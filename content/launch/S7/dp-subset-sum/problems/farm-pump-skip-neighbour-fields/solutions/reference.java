import java.io.*;
import java.util.*;

public class Main {
    // Return the largest total at most t with no two neighbouring fields.
    static int mostWater(int n, int t, int[] w) {
        boolean[] before = new boolean[t + 1];
        boolean[] last = new boolean[t + 1];
        before[0] = true;
        last[0] = true;
        for (int x : w) {
            boolean[] now = last.clone();
            for (int s = x; s <= t; s++) now[s] |= before[s - x];
            before = last; last = now;  // viz: field
        }
        int best = t;
        while (!last[best]) best--;
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int t = in.nextInt();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        System.out.println(mostWater(n, t, w));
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
