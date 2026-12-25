import java.io.*;
import java.util.*;

public class Main {
    // parent[i], length[i] describe the cable above dish i (i = 2..n). Return {total, dish}.
    static long[] bestDrop(int n, int[] parent, long[] length, int[] listed) {
        long[] count = new long[n + 1];
        long[] owner = new long[n + 1];
        long[] saved = new long[n + 1];
        for (int d : listed) {
            count[d] += 1;
            owner[d] += d;
        }
        long total = 0;
        for (int v = n; v > 1; v--) {
            if (count[v] == 0) continue;
            total += length[v];  // viz: cable
            if (count[v] == 1) saved[(int) owner[v]] += length[v];
            count[parent[v]] += count[v];
            owner[parent[v]] += owner[v];
        }
        int dish = listed[0];
        for (int d : listed)
            if (saved[d] > saved[dish] || (saved[d] == saved[dish] && d < dish)) dish = d;
        return new long[] {total - saved[dish], dish};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] parent = new int[n + 1];
        long[] length = new long[n + 1];
        int[] listed = new int[k];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 2; i <= n; i++) length[i] = in.nextLong();
        for (int i = 0; i < k; i++) listed[i] = in.nextInt();
        long[] answer = bestDrop(n, parent, length, listed);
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
