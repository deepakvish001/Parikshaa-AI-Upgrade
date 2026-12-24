import java.io.*;
import java.util.*;

public class Main {
    static int fewestMoves(int n) {
        int[] moves = new int[n + 1];
        for (int x = 2; x <= n; x++) {
            int best = moves[x - 1];
            if (x % 2 == 0) best = Math.min(best, moves[x / 2]);
            if (x % 3 == 0) best = Math.min(best, moves[x / 3]);
            moves[x] = best + 1;  // viz: count
        }
        return moves[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(fewestMoves(in.nextInt()));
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
