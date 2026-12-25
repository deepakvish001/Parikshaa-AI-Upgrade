import java.io.*;
import java.util.*;

public class Main {
    // a[i] commits and cap b[i] for each branch. Return the number of winning first moves.
    static int winningMoves(int[] a, int[] b) {
        int total = 0;
        for (int i = 0; i < a.length; i++) total ^= a[i] % (b[i] + 1);
        if (total == 0) return 0;
        int count = 0;
        for (int i = 0; i < a.length; i++) {
            int g = a[i] % (b[i] + 1);
            int t = g ^ total;  // viz: branch
            if (t < g || (t <= b[i] && a[i] > b[i])) count++;
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        int[] b = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) b[i] = in.nextInt();
        System.out.println(winningMoves(a, b));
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
