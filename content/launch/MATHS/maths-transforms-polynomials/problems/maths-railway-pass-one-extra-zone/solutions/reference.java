import java.io.*;
import java.util.*;

public class Main {
    // Return m + 1 rows {best value, number of passes}.
    static long[][] bestPasses(int m, int[] zones, int[] fare) {
        int size = 1 << m;
        long[] none = new long[size], one = new long[size];
        for (int i = 0; i < zones.length; i++) none[zones[i]] += fare[i];
        for (int bit = 1; bit < size; bit *= 2)
            for (int s = 0; s < size; s++)
                if ((s & bit) == 0) {
                    int t = s | bit;
                    one[t] += one[s];
                    one[s] += none[t];
                    none[t] += none[s];
                }
        long[][] res = new long[m + 1][2];
        for (long[] row : res) row[0] = -1;
        for (int chosen = 0; chosen < size; chosen++) {
            int d = Integer.bitCount(chosen);
            long value = none[chosen] + one[chosen];
            if (value > res[d][0]) {
                res[d][0] = value;
                res[d][1] = 0;
            }
            if (value == res[d][0]) res[d][1]++;  // viz: pass
        }
        return res;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), n = in.nextInt();
        int[] zones = new int[n], fare = new int[n];
        for (int i = 0; i < n; i++) {
            zones[i] = in.nextInt();
            fare[i] = in.nextInt();
        }
        for (long[] row : bestPasses(m, zones, fare)) System.out.println(row[0] + " " + row[1]);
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
