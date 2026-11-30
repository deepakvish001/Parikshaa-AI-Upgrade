import java.io.*;
import java.util.*;

public class Main {
    static boolean nextOrder(int[] a) {
        int n = a.length;
        int i = n - 2;
        while (i >= 0 && a[i] >= a[i + 1]) i--;
        // Wrong: when there is no pivot it gives up at once and leaves the array as it is,
        // so it prints "wrapped" with the LAST order instead of the smallest one.
        if (i < 0) return false;
        int j = n - 1;
        while (a[j] <= a[i]) j--;
        int tmp = a[i]; a[i] = a[j]; a[j] = tmp;
        int lo = i + 1, hi = n - 1;
        while (lo < hi) {
            tmp = a[lo]; a[lo] = a[hi]; a[hi] = tmp;
            lo++;
            hi--;
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = in.nextInt();
            boolean found = nextOrder(a);
            out.append(found ? "next" : "wrapped");
            for (int x : a) out.append(' ').append(x);
            out.append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
