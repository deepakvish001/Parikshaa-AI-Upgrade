import java.io.*;
import java.util.*;

public class Main {
    static int lowerBound(int[] a, int len, int x) {
        int lo = 0, hi = len;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (a[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    // rating is in final table order. Return the number of big upsets.
    static long countUpsets(int[] rating, int D) {
        int[] values = rating.clone();
        Arrays.sort(values);
        int len = values.length;
        int[] tree = new int[len + 1];
        long total = 0;
        for (int value : rating) {
            int below = 0;
            for (int i = lowerBound(values, len, value - D); i > 0; i &= i - 1) below += tree[i];
            total += below;
            for (int i = lowerBound(values, len, value) + 1; i <= len; i += i & -i) tree[i]++;  // viz: team
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), D = in.nextInt();
        int[] rating = new int[n];
        for (int i = 0; i < n; i++) rating[i] = in.nextInt();
        System.out.println(countUpsets(rating, D));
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
