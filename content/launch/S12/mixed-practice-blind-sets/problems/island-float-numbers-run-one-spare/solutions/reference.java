import java.io.*;
import java.util.*;

public class Main {
    static int[] values, other;
    static boolean[] present;
    static int best;

    static void add(int i) {
        if (present[i]) return;
        present[i] = true;
        int m = values.length, left = i, right = i;
        if (i > 0 && present[i - 1] && values[i - 1] == values[i] - 1) left = other[i - 1];
        if (i + 1 < m && present[i + 1] && values[i + 1] == values[i] + 1) right = other[i + 1];
        other[left] = right;
        other[right] = left;
        int found = values[right] - values[left] + 2;
        int up = right + 1, down = left - 1;
        if (up < m && values[up] == values[right] + 1) up++;
        if (down >= 0 && values[down] == values[left] - 1) down--;
        if (up < m && present[up] && values[up] == values[right] + 2)
            found = values[other[up]] - values[left] + 1;
        if (down >= 0 && present[down] && values[down] == values[left] - 2)
            found = Math.max(found, values[right] - values[other[down]] + 1);
        if (found > best) best = found;  // viz: grow
    }

    // a[i] and parent[i] are for island i, 1-indexed. Return the n answers.
    static int[] longestRuns(int n, int[] a, int[] parent) {
        int[] sorted = Arrays.copyOfRange(a, 1, n + 1);
        Arrays.sort(sorted);
        int m = 0;
        for (int x : sorted) if (m == 0 || sorted[m - 1] != x) sorted[m++] = x;
        values = Arrays.copyOf(sorted, m);
        other = new int[m];
        present = new boolean[m];
        best = 0;
        int[] size = new int[n + 1], heavy = new int[n + 1], enter = new int[n + 1], freeAt = new int[n + 1];
        int[] order = new int[n], id = new int[n + 1], first = new int[n + 1], next = new int[n + 1];
        for (int v = 1; v <= n; v++) {
            id[v] = Arrays.binarySearch(values, a[v]);
            size[v] = 1;
        }
        for (int v = n; v > 1; v--) {
            int p = parent[v];
            size[p] += size[v];
            if (heavy[p] == 0 || size[v] > size[heavy[p]]) heavy[p] = v;
            next[v] = first[p];
            first[p] = v;
        }
        freeAt[1] = 1;
        order[0] = 1;
        for (int v = 2; v <= n; v++) {
            int p = parent[v];
            enter[v] = freeAt[p];
            freeAt[p] += size[v];
            freeAt[v] = enter[v] + 1;
            order[enter[v]] = v;
        }
        int[] answer = new int[n];
        int[] stack = new int[2 * n + 2];
        int top = 0;
        stack[top++] = 3;
        while (top > 0) {
            int code = stack[--top];
            int v = code >> 1, keep = code & 1;
            if (v > 0) {
                int big = heavy[v];
                stack[top++] = -(v * 2 + keep);
                if (big != 0) stack[top++] = big * 2 + 1;
                for (int child = first[v]; child != 0; child = next[child])
                    if (child != big) stack[top++] = child * 2;
                continue;
            }
            code = -code;
            v = code >> 1;
            keep = code & 1;
            int start = enter[v], stop = start + size[v], from = start, to = start;
            if (heavy[v] != 0) { from = enter[heavy[v]]; to = from + size[heavy[v]]; }
            for (int at = start; at < from; at++) add(id[order[at]]);
            for (int at = to; at < stop; at++) add(id[order[at]]);
            answer[v - 1] = best;  // viz: island
            if (keep == 0) {
                for (int at = start; at < stop; at++) present[id[order[at]]] = false;
                best = 0;
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n + 1], parent = new int[n + 1];
        for (int i = 1; i <= n; i++) a[i] = in.nextInt();
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : longestRuns(n, a, parent)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
