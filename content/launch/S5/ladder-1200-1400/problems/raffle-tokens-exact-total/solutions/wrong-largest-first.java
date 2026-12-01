import java.io.*;
import java.util.*;

// Bug: tries the numbers from the biggest down. The pruning is right and every way it prints is
// valid, but the first m ways it finds are the LAST ones in dictionary order, printed backwards.
public class Main {
    static int N, M;
    static List<String> ways;
    static int[] path;

    static void pick(int hi, int r, long rem, int depth) {
        if (r == 0) {
            StringBuilder sb = new StringBuilder();
            for (int i = depth - 1; i >= 0; i--) {
                if (i < depth - 1) sb.append(' ');
                sb.append(path[i]);
            }
            ways.add(sb.toString());
            return;
        }
        for (int v = hi; v >= r; v--) {
            long high = (long) r * v - (long) r * (r - 1) / 2;
            if (high < rem) break;
            long low = v + (long) (r - 1) * r / 2;
            if (low > rem) continue;
            path[depth] = v;
            pick(v - 1, r - 1, rem - v, depth + 1);
            if (ways.size() == M) return;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            N = in.nextInt();
            int k = in.nextInt();
            long s = in.nextLong();
            M = in.nextInt();
            ways = new ArrayList<>();
            path = new int[k];
            pick(N, k, s, 0);
            out.append(ways.size()).append('\n');
            for (String w : ways) out.append(w).append('\n');
        }
        System.out.print(out);
    }
}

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
