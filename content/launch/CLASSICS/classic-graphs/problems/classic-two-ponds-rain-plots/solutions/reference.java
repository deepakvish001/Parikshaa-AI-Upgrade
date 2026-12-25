import java.io.*;
import java.util.*;

public class Main {
    // h[r*m + c] is the height of the plot in row r, column c. Return the count.
    static int bothPonds(int n, int m, int[] h) {
        int[] got = new int[n * m];
        int[] todo = new int[n * m];
        for (int side = 0; side < 2; side++) {
            int bit = 1 << side;
            int size = 0;
            for (int i = 0; i < n + m; i++) {
                int cell;
                if (i < m) cell = side == 0 ? i : (n - 1) * m + i;
                else cell = side == 0 ? (i - m) * m : (i - m) * m + m - 1;
                if ((got[cell] & bit) == 0) {
                    got[cell] |= bit;
                    todo[size++] = cell;
                }
            }
            for (int i = 0; i < size; i++) {
                int cell = todo[i], r = cell / m, c = cell % m;
                int[] next = {r > 0 ? cell - m : -1, r < n - 1 ? cell + m : -1, c > 0 ? cell - 1 : -1, c < m - 1 ? cell + 1 : -1};
                for (int to : next) {
                    if (to >= 0 && (got[to] & bit) == 0 && h[to] >= h[cell]) {
                        got[to] |= bit;  // viz: climb
                        todo[size++] = to;
                    }
                }
            }
        }
        int total = 0;
        for (int g : got) if (g == 3) total++;
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] h = new int[n * m];
        for (int i = 0; i < n * m; i++) h[i] = in.nextInt();
        System.out.println(bothPonds(n, m, h));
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
