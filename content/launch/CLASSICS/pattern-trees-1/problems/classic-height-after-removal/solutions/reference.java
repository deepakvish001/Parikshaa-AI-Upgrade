import java.io.*;
import java.util.*;

public class Main {
    // left[v] and right[v] are the next stations (0 for none). Return one answer per query.
    static int[] closedHeights(int n, int[] left, int[] right, int[] queries) {
        int[] depth = new int[n + 1];
        int[] order = new int[n];
        order[0] = 1;
        int size = 1;
        for (int i = 0; i < size; i++) {
            int v = order[i];
            for (int c : new int[] {left[v], right[v]}) {
                if (c == 0) continue;
                depth[c] = depth[v] + 1;
                order[size++] = c;
            }
        }
        int[] deep = depth.clone();
        for (int i = n - 1; i >= 0; i--) {
            int v = order[i];
            for (int c : new int[] {left[v], right[v]}) {
                if (c != 0 && deep[c] > deep[v]) deep[v] = deep[c];
            }
        }
        int[] first = new int[n];
        int[] second = new int[n];
        for (int d = 0; d < n; d++) first[d] = second[d] = d - 1;
        for (int v : order) {
            int d = depth[v], r = deep[v];
            if (r > first[d]) {
                second[d] = first[d]; first[d] = r;  // viz: put
            } else if (r > second[d]) {
                second[d] = r;  // viz: put2
            }
        }
        int[] answer = new int[queries.length];
        for (int i = 0; i < queries.length; i++) {
            int x = queries[i], d = depth[x];
            answer[i] = deep[x] == first[d] ? second[d] : first[d];
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] left = new int[n + 1];
        int[] right = new int[n + 1];
        for (int v = 1; v <= n; v++) {
            left[v] = in.nextInt();
            right[v] = in.nextInt();
        }
        int[] queries = new int[q];
        for (int i = 0; i < q; i++) queries[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int a : closedHeights(n, left, right, queries)) out.append(a).append('\n');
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
