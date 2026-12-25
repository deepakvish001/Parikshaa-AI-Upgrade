import java.io.*;
import java.util.*;

public class Main {
    // a[i] is the shade of tile i + 1. Return the number of choices (i, j, r).
    static long countCuts(int n, int[] a) {
        int m = n + 1;
        int[] prefix = new int[m];
        for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] ^ a[i];
        int[] order = new int[m], nextOrder = new int[m], starts = new int[m], nextStarts = new int[m];
        int[] upto = new int[2 * m], zeros = new int[m], ones = new int[m];
        for (int i = 0; i < m; i++) order[i] = i;
        int groups = 1;
        long total = 0;
        for (int h = 29; h >= 0; h--) {
            int[] seen = new int[2];
            for (int i = 0; i < m; i++) {
                seen[(prefix[i] >> h) & 1]++;
                upto[2 * i] = seen[0];
                upto[2 * i + 1] = seen[1];
            }
            int nextGroups = 0, filled = 0;
            long[] cnt = new long[2], summed = new long[2];
            for (int g = 0; g < groups; g++) {
                int first = starts[g], last = g + 1 < groups ? starts[g + 1] : m;
                cnt[0] = cnt[1] = summed[0] = summed[1] = 0;
                int z = 0, o = 0;
                for (int at = first; at < last; at++) {
                    int r = order[at];
                    int own = (prefix[r] >> h) & 1, other = own ^ 1;
                    total += cnt[other] * upto[2 * r + other] - summed[other];  // viz: pair
                    cnt[own]++;
                    summed[own] += upto[2 * r + own];
                    if (own == 1) ones[o++] = r;
                    else zeros[z++] = r;
                }
                if (z > 0) {
                    nextStarts[nextGroups++] = filled;
                    for (int i = 0; i < z; i++) nextOrder[filled++] = zeros[i];
                }
                if (o > 0) {
                    nextStarts[nextGroups++] = filled;
                    for (int i = 0; i < o; i++) nextOrder[filled++] = ones[i];
                }
            }
            int[] t = order; order = nextOrder; nextOrder = t;
            t = starts; starts = nextStarts; nextStarts = t;
            groups = nextGroups;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(countCuts(n, a));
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
