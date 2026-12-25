import java.io.*;
import java.util.*;

public class Main {
    static int rootOf(int[] parent, int x) {
        while (parent[x] != x) x = parent[x] = parent[parent[x]];
        return x;
    }

    // switches[i] = {l, r}. Return the number of sets modulo 10^9 + 7.
    static long countChoices(String target, int[][] switches) {
        int n = target.length();
        int[] odd = new int[n + 1], parent = new int[n + 1];
        for (int i = 0; i <= n; i++) {
            int left = i > 0 ? target.charAt(i - 1) - '0' : 0;
            int right = i < n ? target.charAt(i) - '0' : 0;
            odd[i] = left ^ right;
            parent[i] = i;
        }
        int groups = n + 1;
        for (int[] s : switches) {
            int a = rootOf(parent, s[0] - 1), b = rootOf(parent, s[1]);
            if (a != b) {  // viz: switch
                parent[a] = b;
                odd[b] ^= odd[a];
                groups--;
            }
        }
        for (int x = 0; x <= n; x++)
            if (parent[x] == x && odd[x] == 1) return 0;
        long ways = 1;
        for (int i = switches.length - (n + 1 - groups); i > 0; i--) ways = ways * 2 % 1000000007;
        return ways;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        String target = in.next();
        int[][] switches = new int[m][];
        for (int i = 0; i < m; i++) switches[i] = new int[] {in.nextInt(), in.nextInt()};
        System.out.println(countChoices(target, switches));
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
