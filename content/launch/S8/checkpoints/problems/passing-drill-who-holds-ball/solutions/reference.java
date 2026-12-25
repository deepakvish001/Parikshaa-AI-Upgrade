import java.io.*;
import java.util.*;

public class Main {
    // to[i] for i = 1..n (to[0] is unused). Return {holder, different holders}.
    static int[] afterPasses(int[] to, int s, long k) {
        int[] first = new int[to.length], order = new int[to.length];
        Arrays.fill(first, -1);
        int m = 0, at = s;
        while (first[at] < 0) {
            first[at] = m;
            order[m++] = at;  // viz: pass
            at = to[at];
        }
        if (k < m) return new int[] {order[(int) k], (int) k + 1};
        int start = first[at];
        return new int[] {order[start + (int) ((k - start) % (m - start))], m};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), s = in.nextInt();
        long k = in.nextLong();
        int[] to = new int[n + 1];
        for (int i = 1; i <= n; i++) to[i] = in.nextInt();
        int[] answer = afterPasses(to, s, k);
        System.out.println(answer[0] + " " + answer[1]);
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
