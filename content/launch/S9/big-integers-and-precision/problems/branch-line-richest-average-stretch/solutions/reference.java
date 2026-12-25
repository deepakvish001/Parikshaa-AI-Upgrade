import java.io.*;
import java.util.*;

public class Main {
    // is a*b smaller than c*d? (the products may not fit in 64 bits)
    static boolean smaller(long a, long b, long c, long d) {
        long high1 = Math.multiplyHigh(a, b), high2 = Math.multiplyHigh(c, d);
        if (high1 != high2) return high1 < high2;
        return Long.compareUnsigned(a * b, c * d) < 0;
    }

    // parent[i] and gain[i] for stations i = 1..n (index 0 unused). Return n lengths.
    static int[] bestStretch(int[] parent, long[] gain) {
        int n = gain.length - 1;
        int[] head = new int[n + 1], nextKid = new int[n + 1];
        for (int v = 2; v <= n; v++) {
            nextKid[v] = head[parent[v]];
            head[parent[v]] = v;
        }
        long[] depth = new long[n + 1], total = new long[n + 1];
        int[] hull = new int[n + 2], place = new int[n + 1], old = new int[n + 1], before = new int[n + 1];
        int[] answer = new int[n], todo = new int[2 * n + 2];
        int size = 1, count = 0;
        todo[count++] = 1;
        while (count > 0) {
            int v = todo[--count];
            if (v < 0) {
                hull[place[-v]] = old[-v];
                size = before[-v];
                continue;
            }
            int up = parent[v];
            depth[v] = depth[up] + 1;
            total[v] = total[up] + gain[v];
            int low = 0, high = size - 1;
            while (low < high) {
                int mid = (low + high + 1) / 2;
                int a = hull[mid - 1], b = hull[mid];
                if (smaller(total[b] - total[a], depth[v] - depth[b], total[v] - total[b], depth[b] - depth[a]))
                    low = mid;
                else
                    high = mid - 1;
            }
            answer[v - 1] = (int) (depth[v] - depth[hull[low]]);  // viz: station
            place[v] = low + 1;
            old[v] = hull[low + 1];
            before[v] = size;
            hull[low + 1] = v;
            size = low + 2;
            todo[count++] = -v;
            for (int k = head[v]; k != 0; k = nextKid[k]) todo[count++] = k;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] gain = new long[n + 1];
        int[] parent = new int[n + 1];
        for (int i = 1; i <= n; i++) gain[i] = in.nextLong();
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        int[] answer = bestStretch(parent, gain);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(answer[i]).append(i + 1 < n ? " " : "\n");
        System.out.print(out);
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
