import java.io.*;
import java.util.*;

public class Main {
    // sign[i] is '+', '-' or '?', and x[i] its number. Return the answers of '?'.
    static List<Integer> shedQueries(int m, char[] sign, int[] x) {
        int half = (m + 1) / 2, lows = 1 << half, highs = 1 << (m - half);
        int[][] table = new int[highs][lows];
        List<Integer> out = new ArrayList<>();
        for (int i = 0; i < sign.length; i++) {
            int lo = x[i] & (lows - 1), hi = x[i] >> half;
            if (sign[i] == '?') {
                int total = table[hi][0];
                for (int s = lo; s > 0; s = (s - 1) & lo) total += table[hi][s];
                out.add(total);
            } else {
                int delta = sign[i] == '+' ? 1 : -1;
                for (int h = hi; h < highs; h = (h + 1) | hi)
                    table[h][lo] += delta;  // viz: update
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt(), m = in.nextInt();
        char[] sign = new char[q];
        int[] x = new int[q];
        for (int i = 0; i < q; i++) {
            sign[i] = in.next().charAt(0);
            x[i] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int v : shedQueries(m, sign, x)) sb.append(v).append('\n');
        System.out.print(sb);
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
