import java.io.*;
import java.util.*;

public class Main {
    static long worstCut(int n, String kind, int[][] cables) {
        int m = cables.length;
        int[] head = new int[n + 1], next = new int[2 * m + 2], to = new int[2 * m + 2];
        Arrays.fill(head, 0);
        int slot = 2;
        for (int[] c : cables)
            for (int k = 0; k < 2; k++) {
                to[slot] = c[1 - k];
                next[slot] = head[c[k]];
                head[c[k]] = slot++;
            }
        long[] w = new long[n + 1], l = new long[n + 1];
        long wards = 0, labs = 0, best = 0;
        for (int i = 0; i < n; i++) {
            w[i + 1] = kind.charAt(i) == 'W' ? 1 : 0;
            l[i + 1] = kind.charAt(i) == 'L' ? 1 : 0;
            wards += w[i + 1];
            labs += l[i + 1];
        }
        int[] index = new int[n + 1], low = new int[n + 1], came = new int[n + 1], at = head.clone(), work = new int[n];
        int depth = 1, clock = 1;
        work[0] = 1;
        index[1] = low[1] = 1;
        while (depth > 0) {
            int x = work[depth - 1];
            if (at[x] != 0) {
                int e = at[x], y = to[e];
                at[x] = next[e];
                if ((e ^ 1) == came[x]) continue;
                if (index[y] == 0) {
                    index[y] = low[y] = ++clock;
                    came[y] = e;
                    work[depth++] = y;
                } else {
                    low[x] = Math.min(low[x], index[y]);
                }
                continue;
            }
            if (--depth == 0) break;
            int p = work[depth - 1];
            low[p] = Math.min(low[p], low[x]);
            if (low[x] > index[p]) best = Math.max(best, w[x] * (labs - l[x]) + (wards - w[x]) * l[x]);
            w[p] += w[x];
            l[p] += l[x];  // viz: up
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        String kind = in.next();
        int[][] cables = new int[m][2];
        for (int[] c : cables) {
            c[0] = in.nextInt();
            c[1] = in.nextInt();
        }
        System.out.println(worstCut(n, kind, cables));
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
