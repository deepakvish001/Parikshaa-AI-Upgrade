import java.io.*;
import java.util.*;

public class Main {
    static int printCost(String title, int a, int b) {
        char[] s = title.toCharArray();
        int n = s.length;
        int[] longest = new int[n];
        int[] same = new int[n + 1];
        int[] mirror = new int[n + 1];
        for (int i = n - 1; i >= 0; i--) {
            for (int k = 0; k < i; k++) {
                same[k] = s[i] == s[k] ? same[k + 1] + 1 : 0;
                longest[i] = Math.max(longest[i], Math.min(same[k], i - k));
            }
            for (int e = i; e >= 0; e--) {
                mirror[e] = s[i] == s[e] ? (e > 0 ? mirror[e - 1] : 0) + 1 : 0;
                if (e < i) longest[i] = Math.max(longest[i], Math.min(mirror[e], e + 1));
            }
            same[i] = same[i + 1] + 1;
        }
        int[] cost = new int[n + 1];
        int start = 0;
        for (int end = 1; end <= n; end++) {
            while (start < end && start + longest[start] < end) start++;
            int best = cost[end - 1] + a;
            if (start < end) best = Math.min(best, cost[start] + b);
            cost[end] = best;  // viz: fill
        }
        return cost[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        int a = in.nextInt();
        int b = in.nextInt();
        System.out.println(printCost(s, a, b));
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
