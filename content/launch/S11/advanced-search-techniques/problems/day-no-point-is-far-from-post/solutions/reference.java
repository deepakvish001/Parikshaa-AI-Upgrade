import java.io.*;
import java.util.*;

public class Main {
    static long[] first, last, gap;

    static void pull(int into, int a, int b) {
        if (first[a] < 0) {
            a = b;
            b = 0;
        }
        if (b == 0 || first[b] < 0) {
            first[into] = first[a];
            last[into] = last[a];
            gap[into] = gap[a];
            return;
        }
        long g = Math.max(Math.max(gap[a], gap[b]), first[b] - last[a]);
        first[into] = first[a];
        last[into] = last[b];
        gap[into] = g;
    }

    // p[d] is the post opened on day d+1; requests[j] = {l, r, g}. Return the days (or -1).
    static int[] coverDays(int[] p, long[][] requests) {
        int m = p.length, q = requests.length, size = 1;
        while (size < m) size *= 2;
        int[] spots = p.clone();
        Arrays.sort(spots);
        int[] leaf = new int[m], from = new int[q], to = new int[q], lo = new int[q], hi = new int[q];
        for (int i = 0; i < m; i++) leaf[i] = size + Arrays.binarySearch(spots, p[i]);
        for (int j = 0; j < q; j++) {
            from[j] = below(spots, requests[j][0]);
            to[j] = below(spots, requests[j][1] + 1);
            lo[j] = 1;
            hi[j] = m + 1;
        }
        // slot 2 * size collects from the left, 2 * size + 1 from the right
        int left = 2 * size, right = 2 * size + 1;
        first = new long[2 * size + 2];
        last = new long[2 * size + 2];
        gap = new long[2 * size + 2];
        int[] head = new int[m + 1], next = new int[q];
        while (true) {
            Arrays.fill(head, -1);
            boolean active = false;
            for (int j = 0; j < q; j++)
                if (lo[j] < hi[j]) {
                    int mid = (lo[j] + hi[j]) / 2;
                    next[j] = head[mid];
                    head[mid] = j;
                    active = true;
                }
            if (!active) break;
            Arrays.fill(first, -1);
            Arrays.fill(gap, 0);
            for (int day = 1; day <= m; day++) {
                int k = leaf[day - 1];
                first[k] = last[k] = p[day - 1];
                for (k /= 2; k > 0; k /= 2) pull(k, 2 * k, 2 * k + 1);
                for (int j = head[day]; j >= 0; j = next[j]) {
                    first[left] = first[right] = -1;
                    for (int a = from[j] + size, b = to[j] + size; a < b; a /= 2, b /= 2) {
                        if ((a & 1) == 1) pull(left, left, a++);
                        if ((b & 1) == 1) pull(right, --b, right);
                    }
                    pull(left, left, right);
                    long l = requests[j][0], r = requests[j][1], g = requests[j][2];
                    if (first[left] >= 0 && first[left] - l <= g && r - last[left] <= g && gap[left] <= 2 * g) hi[j] = day;  // viz: test
                    else lo[j] = day + 1;
                }
            }
        }
        for (int j = 0; j < q; j++)
            if (lo[j] > m) lo[j] = -1;
        return lo;
    }

    static int below(int[] a, long v) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (a[mid] < v) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), q = in.nextInt();
        int[] p = new int[m];
        for (int i = 0; i < m; i++) p[i] = in.nextInt();
        long[][] requests = new long[q][3];
        for (long[] w : requests) for (int i = 0; i < 3; i++) w[i] = in.nextLong();
        StringBuilder sb = new StringBuilder();
        for (int d : coverDays(p, requests)) sb.append(d).append('\n');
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
