import java.io.*;
import java.util.*;

public class Main {
    // pairs[i] is {a, b}. Return the number of balanced trios.
    static long sameTrios(int n, int[][] pairs) {
        int[] degree = new int[n + 1];
        for (int[] p : pairs) {
            degree[p[0]]++;
            degree[p[1]]++;
        }
        long corners = 0;
        for (int v = 1; v <= n; v++) {
            corners += (long) degree[v] * (n - 1 - degree[v]);  // viz: add
        }
        return (long) n * (n - 1) * (n - 2) / 6 - corners / 2;  // viz: done
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] pairs = new int[m][2];
        for (int i = 0; i < m; i++) {
            pairs[i][0] = in.nextInt();
            pairs[i][1] = in.nextInt();
        }
        System.out.println(sameTrios(n, pairs));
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
