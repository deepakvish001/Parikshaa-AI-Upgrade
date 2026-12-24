import java.io.*;
import java.util.*;

public class Main {
    static boolean fits(int n, int[] x, int[] y, int[] flip, int k) {
        int[] head = new int[n + 1], next = new int[2 * k], to = new int[2 * k], w = new int[2 * k];
        Arrays.fill(head, -1);
        for (int i = 0, e = 0; i < k; i++) {
            to[e] = y[i];
            w[e] = flip[i];
            next[e] = head[x[i]];
            head[x[i]] = e++;
            to[e] = x[i];
            w[e] = flip[i];
            next[e] = head[y[i]];
            head[y[i]] = e++;
        }
        int[] van = new int[n + 1], stack = new int[n];
        Arrays.fill(van, -1);
        for (int start = 1; start <= n; start++) {
            if (van[start] >= 0) continue;
            van[start] = 0;
            int top = 0;
            stack[top++] = start;
            while (top > 0) {
                int u = stack[--top];
                for (int e = head[u]; e >= 0; e = next[e]) {
                    int want = van[u] ^ w[e];
                    if (van[to[e]] < 0) {
                        van[to[e]] = want;
                        stack[top++] = to[e];
                    } else if (van[to[e]] != want) {
                        return false;
                    }
                }
            }
        }
        return true;
    }

    // flip[i] is 1 for a D note and 0 for an S note.
    static int firstBadNote(int n, int[] x, int[] y, int[] flip) {
        int m = x.length, low = 0, high = m;
        while (low < high) {
            int mid = (low + high + 1) / 2;
            if (fits(n, x, y, flip, mid)) {
                low = mid;  // viz: keep
            } else {
                high = mid - 1;  // viz: cut
            }
        }
        return low < m ? low + 1 : 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] x = new int[m], y = new int[m], flip = new int[m];
        for (int i = 0; i < m; i++) {
            x[i] = in.nextInt();
            y[i] = in.nextInt();
            flip[i] = in.next().equals("D") ? 1 : 0;
        }
        System.out.println(firstBadNote(n, x, y, flip));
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
