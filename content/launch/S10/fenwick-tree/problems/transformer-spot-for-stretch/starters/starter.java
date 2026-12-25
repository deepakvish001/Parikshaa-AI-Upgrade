import java.io.*;
import java.util.*;

public class Main {
    static long[] tw, tp;

    static void add(int i, long dw, long dp) {
        for (; i < tw.length; i += i & -i) {
            tw[i] += dw;
            tp[i] += dp;
        }
    }

    static long sum(long[] tree, int i) {
        long total = 0;
        for (; i > 0; i &= i - 1) total += tree[i];
        return total;
    }

    // place[i], load[i] belong to house i+1. Return {house, loss} for every message of type 2.
    static List<long[]> transformerSpots(int n, int[] place, int[] load, int[][] ops) {
        // TODO: your code here
        return new ArrayList<>();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
