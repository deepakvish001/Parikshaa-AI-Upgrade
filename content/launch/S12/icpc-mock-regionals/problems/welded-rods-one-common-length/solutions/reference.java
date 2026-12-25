import java.io.*;
import java.util.*;

public class Main {
    // Return {smallest total cost, smallest L with that cost}.
    static long[] bestLength(int[] a, long c) {
        int top = 0;
        for (int x : a) top = Math.max(top, x);
        long[] longer = new long[top];
        long total = 0;
        for (int x : a) {
            longer[x - 1]++;
            total += x;
        }
        for (int v = top - 2; v >= 0; v--) longer[v] += longer[v + 1];
        long best = Long.MAX_VALUE;
        int length = 0;
        for (int L = 1; L <= top; L++) {
            long pieces = 0;
            for (int v = 0; v < top; v += L) pieces += longer[v];
            long cost = (L + c) * pieces - total;
            if (cost < best) {
                best = cost; length = L;  // viz: better
            }
        }
        return new long[] {best, length};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long c = in.nextLong();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        long[] answer = bestLength(a, c);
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
