import java.io.*;
import java.util.*;

public class Main {
    static int lower(long[] marks, int size, long key) {
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) >>> 1;
            if (marks[mid] < key) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    // Return the number of different believed tales modulo 1000000007.
    static long countTales(int d, int[] p) {
        long mod = 1000000007;
        long[] marks = new long[p.length];
        for (int i = 0; i < p.length; i++) marks[i] = p[i];
        Arrays.sort(marks);
        int size = 0;
        for (long x : marks)
            if (size == 0 || marks[size - 1] != x) marks[size++] = x;
        long[] tree = new long[size + 1], ending = new long[size];
        long total = 0;
        for (long x : p) {
            int at = lower(marks, size, x);
            long near = 1;
            for (int i = lower(marks, size, x + d + 1); i > 0; i &= i - 1) near += tree[i];
            for (int i = lower(marks, size, x - d); i > 0; i &= i - 1) near -= tree[i];
            near = (near % mod + mod) % mod;
            long change = near - ending[at];
            ending[at] = near;
            total = ((total + change) % mod + mod) % mod;  // viz: day
            for (int i = at + 1; i <= size; i += i & -i) tree[i] = (tree[i] + change) % mod;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), d = in.nextInt();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        System.out.println(countTales(d, p));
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
