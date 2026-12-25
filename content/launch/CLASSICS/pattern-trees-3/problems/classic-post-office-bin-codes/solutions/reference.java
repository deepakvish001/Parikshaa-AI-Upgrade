import java.io.*;
import java.util.*;

public class Main {
    // Arrays are indexed by bin, 1..n; bin 1 is the top. Return the sum modulo 1000000007.
    static long codeTotal(int n, int[] digit, int[] left, int[] right) {
        final long mod = 1000000007L;
        long total = 0;
        int[] todo = new int[n + 1];
        long[] before = new long[n + 1];
        int top = 0;
        todo[top++] = 1;
        while (top > 0) {
            int node = todo[--top];
            long value = (before[node] * 10 + digit[node]) % mod;  // viz: visit
            if (left[node] == 0 && right[node] == 0) total = (total + value) % mod;  // viz: end
            if (right[node] != 0) {
                before[right[node]] = value;
                todo[top++] = right[node];
            }
            if (left[node] != 0) {
                before[left[node]] = value;
                todo[top++] = left[node];
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] digit = new int[n + 1];
        int[] left = new int[n + 1];
        int[] right = new int[n + 1];
        for (int i = 1; i <= n; i++) digit[i] = in.nextInt();
        for (int i = 1; i <= n; i++) {
            left[i] = in.nextInt();
            right[i] = in.nextInt();
        }
        System.out.println(codeTotal(n, digit, left, right));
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
