import java.io.*;
import java.util.*;

public class Main {
    // questions[i] = {l, r, x}, 1-based. Return the greatest length for each.
    static long[] threadLengths(int n, int[] spool, int[][] questions) {
        int[] values = spool.clone();
        Arrays.sort(values);
        int m = 0;
        for (int i = 0; i < n; i++)
            if (i == 0 || values[i] != values[i - 1]) values[m++] = values[i];
        int top = m - 1, cap = n * 18 + 2, used = 1;
        int[] left = new int[cap], right = new int[cap], roots = new int[n + 1];
        long[] total = new long[cap];
        for (int i = 0; i < n; i++) {
            int s = spool[i], at = Arrays.binarySearch(values, 0, m, s);
            int old = roots[i], lo = 0, hi = top;
            roots[i + 1] = used;
            while (true) {
                int node = used++;
                total[node] = total[old] + s;
                if (lo == hi) break;
                int mid = (lo + hi) / 2;
                if (at <= mid) {
                    left[node] = used;
                    right[node] = right[old];
                    old = left[old];
                    hi = mid;
                } else {
                    left[node] = left[old];
                    right[node] = used;
                    old = right[old];
                    lo = mid + 1;
                }
            }
        }
        long[] out = new long[questions.length];
        for (int i = 0; i < questions.length; i++) {
            int x = questions[i][2];
            long length = x;
            while (true) {
                int key = (int) Math.min(length, Integer.MAX_VALUE);
                int at = Arrays.binarySearch(values, 0, m, key);
                int last = at >= 0 ? at : -at - 2;
                int a = roots[questions[i][0] - 1], b = roots[questions[i][1]];
                long small = 0;
                if (last >= top) {
                    small = total[b] - total[a];
                } else if (last >= 0) {
                    int lo = 0, hi = top;
                    while (lo < hi) {
                        int mid = (lo + hi) / 2;
                        if (last <= mid) {
                            a = left[a]; b = left[b]; hi = mid;
                        } else {
                            small += total[left[b]] - total[left[a]];
                            a = right[a]; b = right[b]; lo = mid + 1;
                        }
                    }
                    small += total[b] - total[a];
                }
                if (x + small == length) break;
                length = x + small;  // viz: grow
            }
            out[i] = length;  // viz: done
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] spool = new int[n];
        for (int i = 0; i < n; i++) spool[i] = in.nextInt();
        int[][] questions = new int[q][3];
        for (int[] a : questions)
            for (int k = 0; k < 3; k++) a[k] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (long v : threadLengths(n, spool, questions)) sb.append(v).append('\n');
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
