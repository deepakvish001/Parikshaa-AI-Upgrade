import java.io.*;
import java.util.*;

public class Main {
    // queries[k] = {a, b, len}. Return one pair for every query.
    static long[][] changedTiles(int[] colour, int[][] queries) {
        final int TOP = 100000;
        SplittableRandom rng = new SplittableRandom();
        long[] weight = new long[TOP + 1];
        for (int c = 0; c <= TOP; c++) weight[c] = rng.nextLong();
        int n = colour.length;
        long[] one = new long[n + 1], two = new long[n + 1], mix = new long[n + 1];
        for (int i = 0; i < n; i++) {
            long c = colour[i];
            one[i + 1] = one[i] + c;
            two[i + 1] = two[i] + c * c;
            mix[i + 1] = mix[i] + weight[colour[i]];
        }
        long[][] answers = new long[queries.length][];
        for (int k = 0; k < queries.length; k++) {
            int i = queries[k][0] - 1, j = queries[k][1] - 1, len = queries[k][2];
            long diff = (mix[i + len] - mix[i]) - (mix[j + len] - mix[j]);
            long d1 = (one[i + len] - one[i]) - (one[j + len] - one[j]);
            long d2 = (two[i + len] - two[i]) - (two[j + len] - two[j]);
            long[] answer = {-1, -1};
            if (diff == 0) answer = new long[] {0, 0};
            if (diff != 0 && d1 != 0 && d2 % d1 == 0) {
                long total = d2 / d1;
                long x = (total + d1) / 2, y = (total - d1) / 2;
                if ((total + d1) % 2 == 0 && x >= 1 && x <= TOP && y >= 1 && y <= TOP && diff == weight[(int) x] - weight[(int) y])
                    answer = new long[] {x, y};
            }
            answers[k] = answer;  // viz: ask
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] colour = new int[n];
        for (int i = 0; i < n; i++) colour[i] = in.nextInt();
        int[][] queries = new int[q][3];
        for (int[] s : queries)
            for (int k = 0; k < 3; k++) s[k] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long[] a : changedTiles(colour, queries)) out.append(a[0]).append(' ').append(a[1]).append('\n');
        System.out.print(out);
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
