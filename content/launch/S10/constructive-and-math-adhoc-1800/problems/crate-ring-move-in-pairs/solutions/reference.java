import java.io.*;
import java.util.*;

public class Main {
    static long fewestPairMoves(String s, String t) {
        int n = s.length(), surplus = 0;
        int[] prefix = new int[n];
        for (int i = 0; i < n; i++) {
            int have = (s.charAt(i) == 'L') != (i % 2 == 1) ? 1 : 0;
            int want = (t.charAt(i) == 'L') != (i % 2 == 1) ? 1 : 0;
            surplus += have - want;
            prefix[i] = surplus;  // viz: scan
        }
        if (surplus != 0) return -1;
        int[] order = prefix.clone();
        java.util.Arrays.sort(order);
        long moves = 0, middle = order[n / 2];
        for (int x : prefix) moves += Math.abs(x - middle);
        return moves;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        in.nextInt();
        String s = in.next(), t = in.next();
        System.out.println(fewestPairMoves(s, t));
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
