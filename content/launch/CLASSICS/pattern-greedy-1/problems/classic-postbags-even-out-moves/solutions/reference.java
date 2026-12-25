import java.io.*;
import java.util.*;

public class Main {
    // load[i]: letters in bag i. Return the fewest moves, or -1.
    static long fewestMoves(int[] load) {
        long total = 0;
        for (int x : load) total += x;
        if (total % load.length != 0) return -1;
        long target = total / load.length;
        long running = 0;
        long best = 0;
        for (int x : load) {
            running += x - target;
            best = Math.max(best, Math.max(Math.abs(running), x - target));  // viz: bag
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] load = new int[n];
        for (int i = 0; i < n; i++) load[i] = in.nextInt();
        System.out.println(fewestMoves(load));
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
