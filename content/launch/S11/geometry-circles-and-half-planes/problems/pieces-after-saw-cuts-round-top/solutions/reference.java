import java.io.*;
import java.util.*;

public class Main {
    static long gcdOf(long a, long b) {
        a = Math.abs(a);
        b = Math.abs(b);
        while (b != 0) {
            long t = a % b;
            a = b;
            b = t;
        }
        return a;
    }

    // cuts[i] is {x1, y1, x2, y2}. Return the number of pieces.
    static long countPieces(int R, int[][] cuts) {
        HashSet<String> known = new HashSet<>();
        long[][] done = new long[cuts.length][];
        double[] seen = new double[cuts.length];
        int m = 0;
        long pieces = 1, limit = (long) R * R;
        for (int[] cut : cuts) {
            long a = cut[3] - cut[1], b = cut[0] - cut[2];
            long c = a * cut[0] + b * cut[1];
            long g = gcdOf(gcdOf(a, b), c);
            if (a < 0 || (a == 0 && b < 0)) g = -g;
            a /= g;
            b /= g;
            c /= g;
            String key = a + " " + b + " " + c;
            if (c * c >= limit * (a * a + b * b) || known.contains(key)) continue;
            int k = 0;
            for (int j = 0; j < m; j++) {
                long d = done[j][0], e = done[j][1], f = done[j][2];
                long det = a * e - d * b;
                if (det == 0) continue;
                long px = c * e - f * b, py = a * f - d * c;
                if (px * px + py * py < limit * det * det)
                    seen[k++] = (b != 0 ? (double) px / det : (double) py / det) + 0.0;
            }
            Arrays.sort(seen, 0, k);
            int distinct = 0;
            for (int j = 0; j < k; j++)
                if (j == 0 || seen[j] != seen[j - 1]) distinct++;
            pieces += 1 + distinct;  // viz: add
            known.add(key);
            done[m++] = new long[] {a, b, c};
        }
        return pieces;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), R = in.nextInt();
        int[][] cuts = new int[n][4];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < 4; j++) cuts[i][j] = in.nextInt();
        System.out.println(countPieces(R, cuts));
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
