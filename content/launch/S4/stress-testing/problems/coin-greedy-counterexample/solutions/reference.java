import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int[] c = new int[m];
        for (int i = 0; i < m; i++) c[i] = in.nextInt();
        // If "largest token first" ever fails, it already fails below c[m-2] + c[m-1].
        int limit = (m >= 2) ? c[m - 2] + c[m - 1] : 1;
        int[] best = new int[limit], greedy = new int[limit];
        int top = 0;  // index of the largest token value <= x
        for (int x = 1; x < limit; x++) {
            while (top + 1 < m && c[top + 1] <= x) top++;
            greedy[x] = 1 + greedy[x - c[top]];
            int fewest = Integer.MAX_VALUE;
            for (int i = 0; i <= top; i++) fewest = Math.min(fewest, best[x - c[i]]);
            best[x] = 1 + fewest;
            if (greedy[x] > best[x]) {  // viz: compare
                System.out.println(x);  // viz: found
                return;
            }
        }
        System.out.println(-1);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
