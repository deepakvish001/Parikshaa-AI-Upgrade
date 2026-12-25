import java.io.*;
import java.util.*;

public class Main {
    static int[] value;
    static long[] count, total, best, fresh;
    static int left = 1, right = 0;
    static long noise = 0;

    static void solve(int low, int high, int fromCut, int toCut) {
        if (low > high) return;
        int end = (low + high) / 2, top = Math.min(end - 1, toCut), start = fromCut + 1;
        while (left > start) {
            left--;
            int v = value[left];
            noise += total[v] - count[v] * left;
            count[v]++;
            total[v] += left;
        }
        while (right < end) {
            right++;
            int v = value[right];
            noise += count[v] * right - total[v];
            count[v]++;
            total[v] += right;
        }
        while (left < start) dropFront();
        while (right > end) {
            int v = value[right];
            count[v]--;
            total[v] -= right;
            noise -= count[v] * right - total[v];
            right--;
        }
        long found = Long.MAX_VALUE;
        int where = fromCut;
        for (int cut = fromCut; ; cut++) {
            if (best[cut] + noise < found) {
                found = best[cut] + noise;
                where = cut;
            }
            if (cut == top) break;
            dropFront();
        }
        fresh[end] = found;  // viz: cell
        solve(low, end - 1, fromCut, where);
        solve(end + 1, high, where, toCut);
    }

    static void dropFront() {
        int v = value[left];
        count[v]--;
        total[v] -= left;
        noise -= total[v] - count[v] * left;
        left++;
    }

    static long leastNoise(int n, int k, int[] patrol) {
        value = new int[n + 1];
        for (int i = 1; i <= n; i++) value[i] = patrol[i - 1];
        count = new long[n + 1];
        total = new long[n + 1];
        best = new long[n + 1];
        Arrays.fill(best, Long.MAX_VALUE / 4);
        best[0] = 0;
        for (int layer = 1; layer <= k; layer++) {
            fresh = new long[n + 1];
            Arrays.fill(fresh, Long.MAX_VALUE / 4);
            solve(layer, n, layer - 1, n - 1);
            best = fresh;
        }
        return best[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] patrol = new int[n];
        for (int i = 0; i < n; i++) patrol[i] = in.nextInt();
        System.out.println(leastNoise(n, k, patrol));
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
