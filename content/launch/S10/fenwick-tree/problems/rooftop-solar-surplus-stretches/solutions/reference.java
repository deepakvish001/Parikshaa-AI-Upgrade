import java.io.*;
import java.util.*;

public class Main {
    // balance[0] is day 1. Return the number of good periods.
    static long surplusStretches(int n, int L, int[] balance) {
        long[] total = new long[n + 1];
        for (int i = 0; i < n; i++) total[i + 1] = total[i] + balance[i];
        long[] values = total.clone();
        Arrays.sort(values);
        int size = 0;
        for (int i = 0; i <= n; i++) if (size == 0 || values[i] != values[size - 1]) values[size++] = values[i];
        int[] tree = new int[size + 1];
        long found = 0;
        for (int j = L; j <= n; j++) {
            for (int at = Arrays.binarySearch(values, 0, size, total[j - L]) + 1; at <= size; at += at & -at) tree[at]++;
            for (int at = Arrays.binarySearch(values, 0, size, total[j]); at > 0; at -= at & -at) found += tree[at];  // viz: day
        }
        return found;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), L = in.nextInt();
        int[] balance = new int[n];
        for (int i = 0; i < n; i++) balance[i] = in.nextInt();
        System.out.println(surplusStretches(n, L, balance));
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
