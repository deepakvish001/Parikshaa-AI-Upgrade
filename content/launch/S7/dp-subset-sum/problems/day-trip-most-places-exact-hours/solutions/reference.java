import java.io.*;
import java.util.*;

public class Main {
    // Return the most places whose times add up to exactly t, or -1.
    static int mostPlaces(int n, int t, int[] d) {
        int[] best = new int[t + 1];
        for (int s = 1; s <= t; s++) best[s] = -1;
        int top = 0;
        for (int x : d) {
            for (int s = Math.min(t, top + x); s >= x; s--) {
                if (best[s - x] >= 0 && best[s - x] + 1 > best[s]) best[s] = best[s - x] + 1;
            }
            top = Math.min(t, top + x);  // viz: place
        }
        return best[t];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int t = in.nextInt();
        int[] d = new int[n];
        for (int i = 0; i < n; i++) d[i] = in.nextInt();
        System.out.println(mostPlaces(n, t, d));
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
