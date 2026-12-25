import java.io.*;
import java.util.*;

public class Main {
    static long cheapStretches(int n, long e, int[] w) {
        int size = 100000;
        int[] number = new int[size + 1];
        long[] total = new long[size + 1];
        long effort = 0, good = 0;
        int left = 0;
        for (int right = 0; right < n; right++) {
            int v = w[right], lighterOrSame = 0;
            for (int i = v; i > 0; i &= i - 1) lighterOrSame += number[i];
            effort += (long) v * (right - left - lighterOrSame);
            for (int i = v; i <= size; i += i & -i) { number[i]++; total[i] += v; }
            while (effort > e) {
                int u = w[left];
                for (int i = u; i <= size; i += i & -i) { number[i]--; total[i] -= u; }
                for (int i = u - 1; i > 0; i &= i - 1) effort -= total[i];
                left++;
            }
            good += right - left + 1;  // viz: add
        }
        return good;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long e = in.nextLong();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        System.out.println(cheapStretches(n, e, w));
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
