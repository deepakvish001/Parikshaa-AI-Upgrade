import java.io.*;
import java.util.*;

public class Main {
    static int findRoot(int[] root, int x) {
        while (root[x] != x) {
            root[x] = root[root[x]];
            x = root[x];
        }
        return x;
    }

    // a[i], b[i] are the lockers of member i. Return s numbers, or null if impossible.
    static int[] certainLockers(int n, int[] a, int[] b) {
        int s = a.length;
        int[] root = new int[n + 1], lockers = new int[n + 1], members = new int[n + 1], degree = new int[n + 1];
        for (int v = 0; v <= n; v++) root[v] = v;
        for (int i = 0; i < s; i++) {
            int x = findRoot(root, a[i]), y = findRoot(root, b[i]);
            if (x != y) root[x] = y;
        }
        for (int v = 1; v <= n; v++) lockers[findRoot(root, v)]++;
        for (int i = 0; i < s; i++) members[findRoot(root, a[i])]++;
        for (int v = 1; v <= n; v++)
            if (members[v] > lockers[v]) return null;
        int[] head = new int[n + 1], next = new int[2 * s], edge = new int[2 * s];
        Arrays.fill(head, -1);
        int size = 0;
        for (int i = 0; i < s; i++) {
            for (int v : new int[] {a[i], b[i]}) {
                edge[size] = i;
                next[size] = head[v];
                head[v] = size++;
                degree[v]++;
            }
        }
        int[] answer = new int[s], queue = new int[n + 1];
        boolean[] done = new boolean[s];
        int tail = 0;
        for (int v = 1; v <= n; v++) {
            int r = findRoot(root, v);
            if (degree[v] == 1 && members[r] == lockers[r]) queue[tail++] = v;
        }
        for (int at = 0; at < tail; at++) {
            int v = queue[at];
            for (int e = head[v]; e >= 0; e = next[e]) {
                int i = edge[e];
                if (!done[i]) {
                    done[i] = true;
                    answer[i] = v;
                    int other = a[i] + b[i] - v;
                    degree[other]--;  // viz: take
                    if (degree[other] == 1) queue[tail++] = other;
                    break;
                }
            }
        }
        for (int i = 0; i < s; i++)
            if (!done[i] && a[i] == b[i]) answer[i] = a[i];
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), s = in.nextInt();
        int[] a = new int[s], b = new int[s];
        for (int i = 0; i < s; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        int[] answer = certainLockers(n, a, b);
        if (answer == null) {
            System.out.println(-1);
        } else {
            StringBuilder out = new StringBuilder();
            for (int i = 0; i < s; i++) out.append(answer[i]).append(i + 1 < s ? " " : "\n");
            System.out.print(out);
        }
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
