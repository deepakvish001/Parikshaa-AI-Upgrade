import java.io.*;
import java.util.*;

public class Main {
    // crowd[1..n]; track i joins a[i] and b[i]. Return the helpers of stations 1..n.
    static int[] busierStation(int n, int[] crowd, int[] a, int[] b) {
        int[] head = new int[n + 1], nxt = new int[2 * n], to = new int[2 * n];
        Arrays.fill(head, -1);
        int edges = 0;
        for (int i = 0; i < a.length; i++) {
            to[edges] = b[i];
            nxt[edges] = head[a[i]];
            head[a[i]] = edges++;
            to[edges] = a[i];
            nxt[edges] = head[b[i]];
            head[b[i]] = edges++;
        }
        int[] up = new int[n + 1], helper = new int[n + 1], path = new int[n + 1];
        int[] place = new int[n + 1], old = new int[n + 1], length = new int[n + 1];
        int[] todo = new int[2 * n + 2];
        int top = 0, size = 0;
        todo[top++] = 1;
        while (top > 0) {
            int v = todo[--top];
            if (v < 0) {
                v = -v;
                path[place[v]] = old[v];
                size = length[v];
                continue;
            }
            int low = 0, high = size;
            while (low < high) {
                int mid = (low + high) / 2;
                if (crowd[path[mid]] > crowd[v]) low = mid + 1;
                else high = mid;
            }
            helper[v] = low > 0 ? path[low - 1] : 0;  // viz: help
            place[v] = low;
            old[v] = path[low];
            length[v] = size;
            path[low] = v;
            size = low + 1;
            todo[top++] = -v;
            for (int e = head[v]; e >= 0; e = nxt[e])
                if (to[e] != up[v]) {
                    up[to[e]] = v;
                    todo[top++] = to[e];
                }
        }
        return Arrays.copyOfRange(helper, 1, n + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] crowd = new int[n + 1], a = new int[n - 1], b = new int[n - 1];
        for (int i = 1; i <= n; i++) crowd[i] = in.nextInt();
        for (int i = 0; i < n - 1; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int h : busierStation(n, crowd, a, b)) out.append(h).append(' ');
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
