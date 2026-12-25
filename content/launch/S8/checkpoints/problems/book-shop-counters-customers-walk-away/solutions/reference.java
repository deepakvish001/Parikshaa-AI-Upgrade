import java.io.*;
import java.util.*;

public class Main {
    // customers[i] = {arrive, need}. Return {billed, minute the last bill ends}.
    static long[] billing(int k, long p, long[][] customers) {
        PriorityQueue<Long> freeAt = new PriorityQueue<>();
        for (int i = 0; i < k; i++) freeAt.add(0L);
        long served = 0, last = 0;
        for (long[] c : customers) {
            long start = Math.max(c[0], freeAt.peek());
            if (start - c[0] <= p) {  // viz: customer
                freeAt.poll();
                freeAt.add(start + c[1]);
                served++;
                last = Math.max(last, start + c[1]);
            }
        }
        return new long[] {served, last};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long p = in.nextLong();
        long[][] customers = new long[n][2];
        for (int i = 0; i < n; i++) {
            customers[i][0] = in.nextLong();
            customers[i][1] = in.nextLong();
        }
        long[] answer = billing(k, p, customers);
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
