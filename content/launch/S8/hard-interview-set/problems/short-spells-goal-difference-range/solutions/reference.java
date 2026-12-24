import java.io.*;
import java.util.*;

public class Main {
    static int firstAtLeast(long[] v, int size, long x) {
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (v[mid] < x) lo = mid + 1; else hi = mid;
        }
        return lo;
    }

    static int below(int[] tree, int at) {
        int total = 0;
        for (; at > 0; at &= at - 1) total += tree[at];
        return total;
    }

    static long countSpells(int[] d, int K, long L, long R) {
        int n = d.length;
        long[] prefix = new long[n + 1];
        for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + d[i];
        long[] values = prefix.clone();
        Arrays.sort(values);
        int size = 0;
        for (long x : values)
            if (size == 0 || values[size - 1] != x) values[size++] = x;
        int[] tree = new int[size + 1];
        long answer = 0;
        for (int at = firstAtLeast(values, size, 0) + 1; at <= size; at += at & -at) tree[at]++;
        for (int j = 1; j <= n; j++) {
            if (j > K)
                for (int at = firstAtLeast(values, size, prefix[j - K - 1]) + 1; at <= size; at += at & -at) tree[at]--;
            int high = firstAtLeast(values, size, prefix[j] - L + 1);
            int low = firstAtLeast(values, size, prefix[j] - R);
            int found = below(tree, high) - below(tree, low);
            answer += found;  // viz: end
            for (int at = firstAtLeast(values, size, prefix[j]) + 1; at <= size; at += at & -at) tree[at]++;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), K = in.nextInt();
        long L = in.nextLong(), R = in.nextLong();
        int[] d = new int[n];
        for (int i = 0; i < n; i++) d[i] = in.nextInt();
        System.out.println(countSpells(d, K, L, R));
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
