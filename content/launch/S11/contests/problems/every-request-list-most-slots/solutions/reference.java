import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353, HALF = (MOD + 1) / 2;
    static int size = 1, depth = 0;
    static long[] total, lazy;

    static void apply(int node, long f) {
        total[node] = total[node] * f % MOD;
        lazy[node] = lazy[node] * f % MOD;
    }

    static void push(int node) {
        if (lazy[node] == 1) return;
        apply(2 * node, lazy[node]);
        apply(2 * node + 1, lazy[node]);
        lazy[node] = 1;
    }

    static long takeAndHalve(int p) {
        int leaf = size + p, node = 1;
        long sum = 0;
        for (int shift = depth - 1; shift >= 0; shift--) {
            push(node);
            node = leaf >> shift;
            if ((node & 1) == 1) {
                sum += total[node - 1];
                apply(node - 1, HALF);
            }
        }
        sum = (sum + total[leaf]) % MOD;
        total[leaf] = total[leaf] * HALF % MOD;
        for (node = leaf >> 1; node > 0; node >>= 1) total[node] = (total[2 * node] + total[2 * node + 1]) % MOD;
        return sum;
    }

    static void add(int p, long value) {
        int leaf = size + p, node = 1;
        for (int shift = depth - 1; shift >= 0; shift--) {
            total[node] = (total[node] + value) % MOD;
            push(node);
            node = leaf >> shift;
        }
        total[leaf] = (total[leaf] + value) % MOD;
    }

    static int lowerBound(int[] a, int m, int value) {
        int low = 0, high = m;
        while (low < high) {
            int mid = (low + high) / 2;
            if (a[mid] < value) low = mid + 1;
            else high = mid;
        }
        return low;
    }

    // requests[i] is {l, r}. Return the sum of the yields of all lists, modulo 998244353.
    static int totalOverLists(int[][] requests) {
        Arrays.sort(requests, (a, b) -> Integer.compare(a[1], b[1]));
        int[] ends = new int[requests.length];
        int m = 0;
        for (int[] q : requests)
            if (m == 0 || ends[m - 1] != q[1]) ends[m++] = q[1];
        while (size < m + 1) {
            size *= 2;
            depth++;
        }
        total = new long[2 * size];
        lazy = new long[2 * size];
        Arrays.fill(lazy, 1);
        for (int node = size; node > 0; node /= 2) total[node] = 1;
        long answer = 0;
        for (int[] q : requests) {
            long taken = takeAndHalve(lowerBound(ends, m, q[0]));
            answer = (answer + taken) % MOD;  // viz: take
            add(lowerBound(ends, m, q[1]) + 1, taken * HALF % MOD);
        }
        for (int i = 1; i < requests.length; i++) answer = answer * 2 % MOD;
        return (int) answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] requests = new int[n][2];
        for (int i = 0; i < n; i++) {
            requests[i][0] = in.nextInt();
            requests[i][1] = in.nextInt();
        }
        System.out.println(totalOverLists(requests));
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
