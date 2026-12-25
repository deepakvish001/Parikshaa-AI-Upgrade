import java.io.*;
import java.util.*;

public class Main {
    // a[i] is the number of wheelchairs on floor i. Return the number of winning first moves.
    static int winningMoves(int n, int k, int[] a) {
        int x = 0;
        for (int i = 0; i < n; i++)
            if ((i / k) % 2 == 1) x ^= a[i];  // viz: floor
        if (x == 0) return 0;
        int moves = 0;
        for (int i = k; i < n; i++) {
            if ((i / k) % 2 == 1) {
                if ((a[i] ^ x) < a[i]) moves++;
            } else {
                long t = (long) (a[i - k] ^ x) - a[i - k];
                if (t >= 1 && t <= a[i]) moves++;
            }
        }
        return moves;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(winningMoves(n, k, a));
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
