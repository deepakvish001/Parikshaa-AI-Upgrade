import java.io.*;
import java.util.*;

public class Main {
    // events[k] is {1, x, w} or {2, a, b}. Return {point, cost} for the events of type 2.
    static List<long[]> dropBoxes(int[][] events) {
        int room = events.length * 31 + 2, used = 1;
        int[] L = new int[room], R = new int[room];
        long[] num = new long[room], dist = new long[room];
        final int HI = 1000000000;
        List<long[]> out = new ArrayList<>();
        for (int[] e : events) {
            if (e[0] == 1) {
                int v = 1, lo = 0, hi = HI, x = e[1];
                long w = e[2];
                while (true) {
                    num[v] += w;
                    dist[v] += w * x;
                    if (lo == hi) break;
                    int mid = lo + (hi - lo) / 2;
                    if (x <= mid) {
                        if (L[v] == 0) L[v] = ++used;
                        v = L[v];
                        hi = mid;
                    } else {
                        if (R[v] == 0) R[v] = ++used;
                        v = R[v];
                        lo = mid + 1;
                    }
                }
                continue;  // viz: move
            }
            int a = e[1], b = e[2], p = a;
            long total = num[1], whole = dist[1];
            if (total != 0) {
                long need = (total + 1) / 2;
                int v = 1, lo = 0, hi = HI;
                while (lo < hi) {
                    int mid = lo + (hi - lo) / 2;
                    if (num[L[v]] >= need) {
                        v = L[v];
                        hi = mid;
                    } else {
                        need -= num[L[v]];
                        v = R[v];
                        lo = mid + 1;
                    }
                }
                p = Math.min(Math.max(lo, a), b);
            }
            long left = 0, leftSum = 0;
            for (int v = 1, lo = 0, hi = HI; v != 0;) {
                if (p >= hi) {
                    left += num[v];
                    leftSum += dist[v];
                    break;
                }
                int mid = lo + (hi - lo) / 2;
                if (p > mid) {
                    left += num[L[v]];
                    leftSum += dist[L[v]];
                    v = R[v];
                    lo = mid + 1;
                } else {
                    v = L[v];
                    hi = mid;
                }
            }
            long cost = p * left - leftSum + (whole - leftSum) - p * (total - left);
            out.add(new long[] {p, cost});  // viz: ask
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[][] events = new int[q][3];
        for (int[] e : events) for (int j = 0; j < 3; j++) e[j] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (long[] r : dropBoxes(events)) sb.append(r[0]).append(' ').append(r[1]).append('\n');
        System.out.print(sb);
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
