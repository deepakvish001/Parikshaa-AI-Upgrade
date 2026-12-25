import java.io.*;
import java.util.*;

public class Main {
    static int wetDays(int[][] g) {
        int days = 0;
        for (int j = 0; j < g[0].length; j++) {
            boolean everywhere = true;
            for (int i = 0; i < g.length; i++) {
                if (g[i][j] == 0) everywhere = false;  // viz: cell
            }
            if (everywhere) days++;
        }
        return days;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt();
        int[][] g = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++) g[i][j] = in.nextInt();
        System.out.println(wetDays(g));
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
