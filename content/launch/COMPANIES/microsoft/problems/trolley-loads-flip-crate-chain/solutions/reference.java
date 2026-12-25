import java.io.*;
import java.util.*;

public class Main {
    // weight[i], nxt[i] belong to crate i (index 0 unused). Return the crate numbers.
    static int[] flipLoads(int n, long limit, int head, int[] weight, int[] nxt) {
        int[] out = new int[n];
        int[] load = new int[n];
        int done = 0, size = 0;
        long total = 0;
        for (int node = head; node != 0; node = nxt[node]) {
            load[size++] = node;  // viz: take
            total += weight[node];
            if (total >= limit) {
                while (size > 0) out[done++] = load[--size];
                total = 0;
            }
        }
        for (int i = 0; i < size; i++) out[done++] = load[i];
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long limit = in.nextLong();
        int head = in.nextInt();
        int[] weight = new int[n + 1];
        int[] nxt = new int[n + 1];
        for (int i = 1; i <= n; i++) weight[i] = in.nextInt();
        for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int crate : flipLoads(n, limit, head, weight, nxt)) sb.append(crate).append(' ');
        System.out.println(sb.toString().trim());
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
