import java.io.*;
import java.util.*;

public class Main {
    // f[i] is the number nurse i calls; f[0] is unused.
    static int mostInformed(int n, int[] f) {
        int[] extra = new int[n + 1];  // -1 unknown, -2 on the path
        int[] path = new int[n + 1];
        Arrays.fill(extra, -1);
        int at = 1, known = 0;
        while (extra[at] == -1) {
            extra[at] = 0;
            known++;  // viz: known
            at = f[at];
        }
        int best = 0;
        for (int start = 2; start <= n; start++) {
            int size = 0;
            at = start;
            while (extra[at] == -1) {
                extra[at] = -2;
                path[size++] = at;
                at = f[at];
            }
            if (extra[at] == -2) {
                int cut = 0;
                while (path[cut] != at) cut++;
                for (int i = cut; i < size; i++) extra[path[i]] = size - cut;
                size = cut;
            }
            int more = extra[at];
            for (int i = size - 1; i >= 0; i--) {
                extra[path[i]] = ++more;  // viz: chain
            }
            best = Math.max(best, extra[start]);
        }
        return known + best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] f = new int[n + 1];
        for (int i = 1; i <= n; i++) f[i] = in.nextInt();
        System.out.println(mostInformed(n, f));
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
