import java.io.*;
import java.util.*;

public class Main {
    // stall i earns a[i] a crate, order j moves b[j] crates. Return {largest, smallest}.
    static long[] bestAndWorst(int n, int m, long[] a, long[] b) {
        Arrays.sort(a);
        long[] answers = new long[2];
        for (int turn = 0; turn < 2; turn++) {
            long sign = turn == 0 ? 1 : -1;
            long[] orders = new long[m];
            for (int j = 0; j < m; j++) orders[j] = sign * b[j];
            Arrays.sort(orders);
            long total = 0;
            for (int j = 0; j < m; j++) {
                long stall = orders[j] < 0 ? a[j] : a[n - m + j];
                total += stall * orders[j];  // viz: give
            }
            answers[turn] = sign * total;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        long[] a = new long[n];
        long[] b = new long[m];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        for (int j = 0; j < m; j++) b[j] = in.nextLong();
        long[] answer = bestAndWorst(n, m, a, b);
        System.out.println(answer[0] + " " + answer[1]);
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
