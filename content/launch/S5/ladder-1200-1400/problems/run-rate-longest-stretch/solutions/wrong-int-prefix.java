import java.io.*;
import java.util.*;

// Bug: prefix sums in int. With 100000 days of up to 10^5 runs, the sums of (r - target) reach about
// 10^10 in size, wrap round, and the comparisons go wrong.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int target = in.nextInt();
        int[] p = new int[n + 1];
        for (int i = 0; i < n; i++) p[i + 1] = p[i] + in.nextInt() - target;
        int[] st = new int[n + 1];
        int top = 0;
        for (int i = 0; i <= n; i++)
            if (top == 0 || p[i] < p[st[top - 1]]) st[top++] = i;
        int best = 0;
        for (int j = n; j >= 1; j--) {
            while (top > 0 && p[st[top - 1]] <= p[j]) {
                best = Math.max(best, j - st[--top]);
            }
        }
        System.out.println(best);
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
