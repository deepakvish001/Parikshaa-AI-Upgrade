import java.io.*;
import java.util.*;

public class Main {
    static int fewestPeeled(String s) {
        int n = s.length();
        int[] cost = new int[n];
        for (int i = n - 2; i >= 0; i--) {
            int inside = 0, left = 0;
            for (int j = i + 1; j < n; j++) {
                int below = cost[j];
                if (s.charAt(j) == s.charAt(i)) left = inside;
                else left = Math.min(below, left) + 1;
                cost[j] = left;  // viz: cell
                inside = below;
            }
        }
        return cost[n - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(fewestPeeled(in.next()));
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
