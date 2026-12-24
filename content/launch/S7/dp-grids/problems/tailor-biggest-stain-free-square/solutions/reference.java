import java.io.*;
import java.util.*;

public class Main {
    static int biggestSquare(String[] cloth) {
        int m = cloth[0].length();
        int[] side = new int[m + 1];
        int best = 0;
        for (String row : cloth) {
            int corner = 0;
            for (int c = 1; c <= m; c++) {
                int above = side[c];
                if (row.charAt(c - 1) == '.') {
                    side[c] = 1 + Math.min(above, Math.min(side[c - 1], corner));  // viz: grow
                    best = Math.max(best, side[c]);
                } else {
                    side[c] = 0;
                }
                corner = above;
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        String[] cloth = new String[n];
        for (int i = 0; i < n; i++) cloth[i] = in.next();
        System.out.println(biggestSquare(cloth));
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
