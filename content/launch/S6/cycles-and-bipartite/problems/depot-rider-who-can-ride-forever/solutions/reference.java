import java.io.*;
import java.util.*;

public class Main {
    static boolean canRideForever(int n, int[] a, int[] b) {
        int m = a.length;
        int[] head = new int[n + 1], next = new int[m], color = new int[n + 1], stack = new int[n];
        Arrays.fill(head, -1);
        for (int i = 0; i < m; i++) {
            next[i] = head[a[i]];
            head[a[i]] = i;
        }
        int top = 0;
        stack[top++] = 1;
        color[1] = 1;
        while (top > 0) {
            int u = stack[top - 1];
            int e = head[u];
            if (e >= 0) {
                int v = b[e];
                head[u] = next[e];  // viz: lane
                if (color[v] == 1) return true;
                if (color[v] == 0) {
                    color[v] = 1;
                    stack[top++] = v;
                }
            } else {
                color[u] = 2;
                top--;
            }
        }
        return false;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[m], b = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(canRideForever(n, a, b) ? "FOREVER" : "ENDS");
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
