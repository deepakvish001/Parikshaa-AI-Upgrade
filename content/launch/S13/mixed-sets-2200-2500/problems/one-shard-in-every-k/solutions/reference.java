import java.io.*;
import java.util.*;

public class Main {
    static long commonKinds(int n, int k, int[] a) {
        int[] from = new int[n + 2];
        for (int kind : a) from[kind + 1]++;
        for (int kind = 1; kind <= n + 1; kind++) from[kind] += from[kind - 1];
        int[] free = from.clone(), spots = new int[n], left = new int[n], right = new int[n];
        for (int i = 1; i <= n; i++) spots[free[a[i - 1]]++] = i;
        int[] seen = new int[n * k + 2];  // seen[n + v]: how many earlier prefix sums are v
        long total = 0;
        for (int kind = 1; kind <= n; kind++) {
            int start = from[kind], end = from[kind + 1];
            int reach = 0;
            for (int t = start; t < end; t++) right[t] = reach = Math.max(spots[t], reach + 1) + k - 1;
            reach = n + 1;
            for (int t = end - 1; t >= start; t--) {
                reach = Math.min(spots[t], reach - 1) - (k - 1);
                left[t] = reach - 1;
            }
            for (int t = start; t < end;) {
                int lo = Math.max(1, left[t]), hi = right[t];
                for (t++; t < end && left[t] <= hi; t++) hi = right[t];
                hi = Math.min(hi, n);
                int at = n, low = n, high = n;
                long below = 1, part = 0;  // below: earlier sums that are not larger than this one
                seen[at] = 1;
                for (int i = lo; i <= hi; i++) {
                    if (a[i - 1] == kind) {
                        for (int step = 1; step < k; step++) below += seen[++at];
                        high = Math.max(high, at);
                    } else {
                        below -= seen[at--];
                        low = Math.min(low, at);
                    }
                    part += below;
                    seen[at]++;
                    below++;
                }
                Arrays.fill(seen, low, high + 1, 0);
                total += part;  // viz: stretch
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(commonKinds(n, k, a));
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
