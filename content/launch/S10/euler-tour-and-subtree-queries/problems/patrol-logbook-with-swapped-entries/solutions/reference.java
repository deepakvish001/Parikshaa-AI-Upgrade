import java.io.*;
import java.util.*;

public class Main {
    static int[] parent, log, tin, size;

    // parent[v] for v = 2..n; swap k is (first[k], second[k]), 1-based. Return 1 or 0 for every swap.
    static int[] checkLog(int n, int[] parentOf, int[] entries, int[] first, int[] second) {
        parent = parentOf;
        log = entries.clone();
        int[] head = new int[n + 1], next = new int[n + 1];
        for (int v = 2; v <= n; v++) {
            next[v] = head[parent[v]];
            head[parent[v]] = v;
        }
        int[] order = new int[n], stack = new int[n];
        tin = new int[n + 1];
        size = new int[n + 1];
        int top = 0, len = 0;
        stack[top++] = 1;
        while (top > 0) {
            int v = stack[--top];
            tin[v] = len;
            order[len++] = v;
            for (int c = head[v]; c != 0; c = next[c]) stack[top++] = c;
        }
        Arrays.fill(size, 1);
        for (int i = n - 1; i > 0; i--) size[parent[order[i]]] += size[order[i]];
        int bad = 0;
        for (int k = 0; k + 1 < n; k++) bad += breaks(k);
        int[] answers = new int[first.length];
        for (int s = 0; s < first.length; s++) {
            int a = first[s] - 1, b = second[s] - 1;
            int[] near = {a - 1, a, b - 1, b};
            Arrays.sort(near);
            for (int t = 0; t < 4; t++)
                if (near[t] >= 0 && near[t] < n - 1 && (t == 0 || near[t] != near[t - 1])) bad -= breaks(near[t]);
            int keep = log[a];
            log[a] = log[b];
            log[b] = keep;
            for (int t = 0; t < 4; t++)
                if (near[t] >= 0 && near[t] < n - 1 && (t == 0 || near[t] != near[t - 1])) bad += breaks(near[t]);  // viz: pair
            answers[s] = bad == 0 ? 1 : 0;
        }
        return answers;
    }

    static int breaks(int k) {
        int p = parent[log[k + 1]], a = log[k];
        return p != 0 && tin[p] <= tin[a] && tin[a] < tin[p] + size[p] ? 0 : 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parentOf = new int[n + 1], entries = new int[n];
        for (int v = 2; v <= n; v++) parentOf[v] = in.nextInt();
        for (int k = 0; k < n; k++) entries[k] = in.nextInt();
        int[] first = new int[q], second = new int[q];
        for (int k = 0; k < q; k++) {
            first[k] = in.nextInt();
            second[k] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int a : checkLog(n, parentOf, entries, first, second)) out.append(a == 1 ? "YES\n" : "NO\n");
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
