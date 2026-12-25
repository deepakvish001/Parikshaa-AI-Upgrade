import java.io.*;
import java.util.*;

public class Main {
    static int[] parent, size, history, out;
    static int[][] tube;
    static int top, m;
    static long pairs, need;

    static void join(int i) {
        int u = tube[i - 1][0], v = tube[i - 1][1];
        while (parent[u] != u) u = parent[u];
        while (parent[v] != v) v = parent[v];
        if (u == v) return;
        if (size[u] < size[v]) {
            int t = u;
            u = v;
            v = t;
        }
        pairs += (long) size[u] * size[v];
        parent[v] = u;
        size[u] += size[v];
        history[top++] = v;
    }

    static void undo(int mark) {
        while (top > mark) {
            int child = history[--top];
            int root = parent[child];
            size[root] -= size[child];
            pairs -= (long) size[root] * size[child];
            parent[child] = child;
        }
    }

    static void solve(int low, int high, int first, int last) {
        if (low > high) return;
        int mid = (low + high) / 2;
        int base = top;
        for (int i = mid; i <= Math.min(high, first - 1); i++) join(i);
        int mark = top;
        int found = m + 1;
        for (int day = Math.max(first, mid); day <= Math.min(last, m); day++) {
            join(day);
            if (pairs >= need) {
                found = day;
                break;
            }
        }
        out[mid - 1] = found <= m ? found : -1;  // viz: start
        undo(mark);
        solve(low, mid - 1, first, found);
        undo(base);
        for (int i = Math.max(first, high + 1); i < found; i++) join(i);
        solve(mid + 1, high, found, last);
        undo(base);
    }

    // tubes[i] is fitted on day i+1. Return the answer for every start day.
    static int[] firstDays(int n, long P, int[][] tubes) {
        // TODO: your code here
        return new int[tubes.length];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
