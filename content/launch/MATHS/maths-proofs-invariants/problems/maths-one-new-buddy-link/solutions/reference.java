import java.io.*;
import java.util.*;

public class Main {
    // value[i] belongs to room i + 1, edges holds pairs of room numbers. Return 0, 1 or -1.
    static int oneLink(int n, long[] value, int[][] edges) {
        int m = edges.length;
        int[] first = new int[n];
        Arrays.fill(first, -1);
        int[] next = new int[2 * m];
        int[] to = new int[2 * m];
        for (int i = 0; i < 2 * m; i++) {
            int a = edges[i / 2][i % 2] - 1;
            to[i] = edges[i / 2][1 - i % 2] - 1;
            next[i] = first[a];
            first[a] = i;
        }
        int[] colour = new int[n];
        int[] group = new int[n];
        boolean oddGroupExists = false;
        int bad = 0;
        boolean[] two = new boolean[2];
        int[] size = new int[2];
        long[] diffs = new long[2];
        long[] totals = new long[2];
        for (int start = 0; start < n; start++) {
            if (colour[start] != 0) continue;
            colour[start] = 1;
            group[0] = start;
            int count = 1;
            boolean twoColour = true;
            long diff = 0, total = 0;
            for (int head = 0; head < count; head++) {
                int room = group[head];
                diff += colour[room] * value[room];  // viz: visit
                total += value[room];
                for (int e = first[room]; e >= 0; e = next[e]) {
                    int other = to[e];
                    if (colour[other] == 0) {
                        colour[other] = -colour[room];
                        group[count++] = other;
                    } else if (colour[other] == colour[room]) {
                        twoColour = false;
                    }
                }
            }
            if (!twoColour) oddGroupExists = true;
            if (twoColour ? diff != 0 : total % 2 != 0) {
                if (bad < 2) {
                    two[bad] = twoColour;
                    size[bad] = count;
                    diffs[bad] = diff;
                    totals[bad] = total;
                }
                bad++;
            }
        }
        if (bad == 0) return 0;
        if (bad > 2) return -1;
        boolean ok;
        if (bad == 1) {
            ok = two[0] && totals[0] % 2 == 0 && (size[0] >= 3 || oddGroupExists);
        } else {
            if (!(two[0] && two[1])) ok = (totals[0] + totals[1]) % 2 == 0;
            else if (size[0] == 1 && size[1] == 1) ok = diffs[0] == diffs[1];
            else ok = Math.abs(diffs[0]) == Math.abs(diffs[1]);
        }
        return ok ? 1 : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        long[] value = new long[n];
        for (int i = 0; i < n; i++) value[i] = in.nextLong();
        int[][] edges = new int[m][2];
        for (int i = 0; i < m; i++) {
            edges[i][0] = in.nextInt();
            edges[i][1] = in.nextInt();
        }
        System.out.println(oneLink(n, value, edges));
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
