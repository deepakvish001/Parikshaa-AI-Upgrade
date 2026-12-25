import java.io.*;
import java.util.*;

public class Main {
    // a[i], b[i]: minutes of the two members for lot i+1. Return {p, q} for every arrival.
    static long[][] splitTimes(int[] a, int[] b) {
        int n = a.length;
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (x, y) -> Integer.compare(a[x] * b[y], a[y] * b[x]));
        int[] rank = new int[n];
        for (int k = 0; k < n; k++) rank[order[k]] = k + 1;
        long[] treeA = new long[n + 1], treeB = new long[n + 1];
        int top = 1;
        while (top * 2 <= n) top *= 2;
        long totalB = 0;
        long[][] answer = new long[n][];
        for (int i = 0; i < n; i++) {
            for (int k = rank[i]; k <= n; k += k & -k) {
                treeA[k] += a[i];
                treeB[k] += b[i];
            }
            totalB += b[i];
            int pos = 0;
            long first = 0, second = 0;
            for (int step = top; step > 0; step /= 2) {
                if (pos + step <= n && first + second + treeA[pos + step] + treeB[pos + step] < totalB) {
                    pos += step;
                    first += treeA[pos];
                    second += treeB[pos];
                }
            }
            int j = order[pos];
            long p = first * b[j] + a[j] * (totalB - second);
            long q = a[j] + b[j];
            long x = p, y = q;
            while (y != 0) {
                long rest = x % y;
                x = y;
                y = rest;
            }
            answer[i] = new long[] {p / x, q / x};  // viz: time
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n], b = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) b[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long[] t : splitTimes(a, b)) out.append(t[0]).append(' ').append(t[1]).append('\n');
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
