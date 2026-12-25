import java.io.*;
import java.util.*;

public class Main {
    static long[] countWithout(int[] a) {
        final long M = 1000000007;
        int n = a.length;
        long[] order = new long[n];
        for (int i = 0; i < n; i++) order[i] = (long) a[i] * 100000 + i;
        Arrays.sort(order);
        long[] after = new long[n + 1];
        long[] answer = new long[n];
        after[n] = 1;
        for (int p = n - 1; p >= 0; p--)
            after[p] = after[p + 1] * Math.max(0, order[p] / 100000 - p + 1) % M;
        long before = 1;
        for (int p = 0; p < n; p++) {
            answer[(int) (order[p] % 100000)] = before * after[p + 1] % M;  // viz: guest
            before = before * Math.max(0, order[p] / 100000 - p) % M;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        long[] answer = countWithout(a);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(answer[i]).append(i + 1 < n ? " " : "\n");
        System.out.print(out);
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
