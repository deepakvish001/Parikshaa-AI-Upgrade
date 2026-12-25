import java.io.*;
import java.util.*;

public class Main {
    static int[] length;
    static boolean[] present;
    static int best;

    static void add(int x) {
        if (present[x]) return;
        present[x] = true;
        int left = length[x - 1], right = length[x + 1], joined = left + right + 1;
        length[x] = length[x - left] = length[x + right] = joined;  // viz: join
        best = Math.max(best, joined);
    }

    // parent[i] and design[i] are for weaver i, 1..n. Return the n answers in order.
    static int[] longestRuns(int n, int[] parent, int[] design) {
        int[] size = new int[n + 1], heavy = new int[n + 1], place = new int[n + 1];
        int[] freeAt = new int[n + 1], order = new int[n], answer = new int[n], chain = new int[n];
        Arrays.fill(size, 1);
        for (int v = n; v > 1; v--) {
            int p = parent[v];
            size[p] += size[v];
            if (heavy[p] == 0 || size[v] > size[heavy[p]]) heavy[p] = v;
        }
        freeAt[1] = 1;
        order[0] = 1;
        for (int v = 2; v <= n; v++) {
            place[v] = freeAt[parent[v]];
            freeAt[parent[v]] += size[v];
            freeAt[v] = place[v] + 1;
            order[place[v]] = v;
        }
        length = new int[n + 2];
        present = new boolean[n + 2];
        for (int head = 1; head <= n; head++) {
            if (head > 1 && heavy[parent[head]] == head) continue;
            int top = 0;
            for (int v = head; v != 0; v = heavy[v]) chain[top++] = v;
            best = 0;
            int from = 0, to = 0;
            for (int k = top - 1; k >= 0; k--) {
                int v = chain[k], start = place[v], end = place[v] + size[v];
                if (to != 0) {
                    for (int i = start; i < from; i++) add(design[order[i]]);
                    for (int i = to; i < end; i++) add(design[order[i]]);
                } else {
                    for (int i = start; i < end; i++) add(design[order[i]]);
                }
                from = start;
                to = end;
                answer[v - 1] = best;  // viz: keep
            }
            for (int i = from; i < to; i++) {
                present[design[order[i]]] = false;
                length[design[order[i]]] = 0;
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] design = new int[n + 1], parent = new int[n + 1];
        for (int i = 1; i <= n; i++) design[i] = in.nextInt();
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int x : longestRuns(n, parent, design)) sb.append(x).append(' ');
        System.out.println(sb.toString().trim());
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
