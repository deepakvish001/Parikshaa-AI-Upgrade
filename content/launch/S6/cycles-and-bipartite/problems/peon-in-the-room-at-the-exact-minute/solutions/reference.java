import java.io.*;
import java.util.*;

public class Main {
    static String canBeThere(int n, int[] a, int[] b, int[] room, int[] minute) {
        int m = a.length;
        int[] head = new int[n + 1], next = new int[2 * m], to = new int[2 * m];
        Arrays.fill(head, -1);
        for (int i = 0, e = 0; i < m; i++) {
            to[e] = b[i];
            next[e] = head[a[i]];
            head[a[i]] = e++;
            to[e] = a[i];
            next[e] = head[b[i]];
            head[b[i]] = e++;
        }
        int[] best = new int[2 * n + 2], order = new int[2 * n + 2];
        Arrays.fill(best, -1);
        best[2] = 0;
        order[0] = 2;
        int size = 1;
        for (int i = 0; i < size; i++) {
            int state = order[i];
            int u = state / 2, p = state % 2;
            for (int e = head[u]; e >= 0; e = next[e]) {
                int nxt = 2 * to[e] + 1 - p;
                if (best[nxt] < 0) {
                    best[nxt] = best[state] + 1;  // viz: reach
                    order[size++] = nxt;
                }
            }
        }
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < room.length; j++) {
            int first = best[2 * room[j] + minute[j] % 2];
            boolean ok = first >= 0 && first <= minute[j] && (minute[j] == 0 || head[1] >= 0);
            out.append(ok ? 'Y' : 'N');
        }
        return out.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[] a = new int[m], b = new int[m], room = new int[q], minute = new int[q];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        for (int j = 0; j < q; j++) {
            room[j] = in.nextInt();
            minute[j] = in.nextInt();
        }
        System.out.println(canBeThere(n, a, b, room, minute));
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
