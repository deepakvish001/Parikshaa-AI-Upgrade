import java.io.*;
import java.util.*;

public class Main {
    /** Groups the arrows by from[i]: start[v] .. start[v + 1] are the indexes of v in the result. */
    static int[] grouped(int n, int[] from, int[] to, int[] start) {
        int[] result = new int[to.length];
        for (int x : from) start[x]++;
        for (int v = 1; v <= n + 1; v++) start[v] += start[v - 1];
        for (int i = to.length - 1; i >= 0; i--) result[--start[from[i]]] = to[i];
        return result;
    }

    // lines[i] lists the stations of line i, walkway i goes from u[i] to v[i]. Return the count.
    static int spareHops(int n, int[][] lines, int[] u, int[] v) {
        int k = lines.length, m = u.length, count = 0;
        int[] line = new int[n + 1], place = new int[n + 1];
        int[] from = new int[n - k + m], to = new int[n - k + m];
        for (int i = 0; i < k; i++) {
            for (int j = 0; j < lines[i].length; j++) {
                line[lines[i][j]] = i;
                place[lines[i][j]] = j;
                if (j > 0) {
                    from[count] = lines[i][j - 1];
                    to[count++] = lines[i][j];
                }
            }
        }
        for (int i = 0; i < m; i++) {
            from[count] = u[i];
            to[count++] = v[i];
        }
        int[] outAt = new int[n + 2], intoAt = new int[n + 2];
        int[] out = grouped(n, from, to, outAt), into = grouped(n, to, from, intoAt);
        int[] waiting = new int[n + 1], order = new int[n];
        int found = 0;
        for (int s = 1; s <= n; s++) {
            waiting[s] = intoAt[s + 1] - intoAt[s];
            if (waiting[s] == 0) order[found++] = s;
        }
        for (int i = 0; i < found; i++) {
            for (int j = outAt[order[i]]; j < outAt[order[i] + 1]; j++) if (--waiting[out[j]] == 0) order[found++] = out[j];
        }
        int[] fill = outAt.clone(), ends = new int[count];
        for (int s : order) for (int j = intoAt[s]; j < intoAt[s + 1]; j++) ends[fill[into[j]]++] = s;
        int far = n + 1, spare = 0;
        int[][] first = new int[n + 1][k];
        for (int i = n - 1; i >= 0; i--) {
            int s = order[i];
            int[] mine = first[s];
            Arrays.fill(mine, far);
            for (int j = outAt[s]; j < outAt[s + 1]; j++) {
                int x = ends[j];
                int known = mine[line[x]];  // viz: arrow
                if (known <= place[x]) {
                    spare++;
                    continue;
                }
                for (int c = 0; c < k; c++) mine[c] = Math.min(mine[c], first[x][c]);
            }
            mine[line[s]] = place[s];
        }
        return spare;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), m = in.nextInt();
        int[][] lines = new int[k][];
        for (int i = 0; i < k; i++) {
            lines[i] = new int[in.nextInt()];
            for (int j = 0; j < lines[i].length; j++) lines[i][j] = in.nextInt();
        }
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        System.out.println(spareHops(n, lines, u, v));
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
