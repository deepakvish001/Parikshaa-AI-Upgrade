import java.io.*;
import java.util.*;

public class Main {
    static final long M = 998244353L;

    static long bellRings(int[] a) {
        int n = a.length;
        long[] inv = new long[n + 1];
        inv[1] = 1;
        for (int i = 2; i <= n; i++) inv[i] = (M - M / i) * inv[(int) (M % i)] % M;
        Arrays.sort(a);
        long answer = 0;
        int start = 0;
        for (int end = 0; end < n; end++) {
            if (end + 1 == n || a[n - 2 - end] != a[n - 1 - end]) {  // viz: look
                answer = (answer + (end + 1 - start) * inv[end + 1]) % M;  // viz: add
                start = end + 1;
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(bellRings(a));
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
