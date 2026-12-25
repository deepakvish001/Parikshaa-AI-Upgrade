import java.io.*;
import java.util.*;

public class Main {
    // parent[v] for v = 2..n, h[v] for v = 1..n. Return the n counts for villages 1..n.
    static int[] seenFlags(int n, int[] parent, int[] h) {
        int[] head = new int[n + 1], next = new int[n + 1];
        for (int v = 2; v <= n; v++) {
            next[v] = head[parent[v]];
            head[parent[v]] = v;
        }
        int[] value = new int[n + 1], path = new int[n + 1], place = new int[n + 1], hidden = new int[n + 1];
        int[] before = new int[n + 1], order = new int[n], todo = new int[2 * n + 2];
        Arrays.fill(value, 1);
        int length = 0, top = 0, count = 0;
        todo[top++] = 1;
        while (top > 0) {
            int v = todo[--top];
            if (v < 0) {
                path[place[-v]] = hidden[-v];
                length = before[-v];
                continue;
            }
            order[count++] = v;
            int low = 0, high = length;
            while (low < high) {
                int mid = (low + high) / 2;
                if (h[path[mid]] >= h[v]) low = mid + 1;
                else high = mid;
            }
            if (low > 0) {
                value[path[low - 1]] -= 1;  // viz: block
            }
            place[v] = low;
            hidden[v] = path[low];
            before[v] = length;
            path[low] = v;
            length = low + 1;
            todo[top++] = -v;
            for (int c = head[v]; c != 0; c = next[c]) todo[top++] = c;
        }
        for (int i = n - 1; i > 0; i--) {
            value[parent[order[i]]] += value[order[i]];  // viz: sum
        }
        return Arrays.copyOfRange(value, 1, n + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] parent = new int[n + 1], h = new int[n + 1];
        for (int v = 2; v <= n; v++) parent[v] = in.nextInt();
        for (int v = 1; v <= n; v++) h[v] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int a : seenFlags(n, parent, h)) out.append(a).append(' ');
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
