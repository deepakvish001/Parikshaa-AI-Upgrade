import java.io.*;
import java.util.*;

public class Main {
    // h[1..n] are the heights, queries holds {l, r}. Return one count a query.
    static int[] guidePairs(int n, int[] h, int[][] queries) {
        int q = queries.length;
        int[] head = new int[n + 1], next = new int[2 * n + 1], to = new int[2 * n + 1];
        int[] st = new int[n + 1];
        int size = 0, used = 0;
        for (int j = 1; j <= n; j++) {
            while (size > 0 && h[st[size - 1]] < h[j]) {
                int i = st[--size];
                to[++used] = j;
                next[used] = head[i];
                head[i] = used;
            }
            if (size > 0) {
                int i = st[size - 1];
                to[++used] = j;
                next[used] = head[i];
                head[i] = used;
                if (h[i] == h[j]) size--;
            }
            st[size++] = j;
        }
        long[] by = new long[q];
        for (int k = 0; k < q; k++) by[k] = queries[k][0] * 100000L + k;
        Arrays.sort(by);
        int[] tree = new int[n + 1], answer = new int[q];
        int nextLeft = n;
        for (int at = q - 1; at >= 0; at--) {
            int k = (int) (by[at] % 100000);
            int l = queries[k][0], r = queries[k][1];
            while (nextLeft >= l) {
                for (int e = head[nextLeft]; e > 0; e = next[e])
                    for (int j = to[e]; j <= n; j += j & -j) tree[j]++;
                nextLeft--;  // viz: add
            }
            int total = 0;
            for (; r > 0; r &= r - 1) total += tree[r];
            answer[k] = total;  // viz: ask
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] h = new int[n + 1];
        for (int i = 1; i <= n; i++) h[i] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int[] p : queries) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int a : guidePairs(n, h, queries)) out.append(a).append('\n');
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
