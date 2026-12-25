import java.io.*;
import java.util.*;

public class Main {
    static int bestShow(String a, String b, int d) {
        int m = b.length();
        int none = -1000000000;
        int[] best = new int[m + 1];
        int[] tied = new int[m + 1];
        Arrays.fill(tied, none);
        for (int i = 0; i < a.length(); i++) {
            char x = a.charAt(i);
            int corner = 0, chain = none;
            for (int j = 1; j <= m; j++) {
                int up = best[j], held = tied[j];
                int value = none;
                if (b.charAt(j - 1) == x) {
                    value = 1 + Math.max(corner, chain + d);  // viz: match
                }
                best[j] = Math.max(Math.max(up, best[j - 1]), value);
                tied[j] = value;
                corner = up;
                chain = held;
            }
        }
        return best[m];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int d = in.nextInt();
        String a = in.next();
        String b = in.next();
        System.out.println(bestShow(a, b, d));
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
