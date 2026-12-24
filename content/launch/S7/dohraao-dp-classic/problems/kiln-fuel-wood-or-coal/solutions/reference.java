import java.io.*;
import java.util.*;

public class Main {
    static long cheapestFire(long S, int[] w, int[] c) {
        long INF = 1L << 60;
        long wood = w[0], one = c[0], two = INF;
        for (int i = 1; i < w.length; i++) {
            long nwood = w[i] + Math.min(wood, Math.min(one, two) + S);
            long none = c[i] + wood + S;
            long ntwo = c[i] + one;
            wood = nwood; one = none; two = ntwo;  // viz: day
        }
        return Math.min(wood, Math.min(one, two));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), S = in.nextInt();
        int[] w = new int[n], c = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        System.out.println(cheapestFire(S, w, c));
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
