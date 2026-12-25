import java.io.*;
import java.util.*;

public class Main {
    static long countDigit(int p, int q, int d, long k) {
        int[] first = new int[q];
        Arrays.fill(first, -1);
        int[] pre = new int[q + 2];
        int r = p % q;
        int i = 0;
        while (i < k && first[r] < 0) {
            first[r] = i;
            int digit = r * 10 / q;
            pre[i + 1] = pre[i] + (digit == d ? 1 : 0); // viz: dig
            r = r * 10 % q;
            i++;
        }
        if (i == k) return pre[i];
        int start = first[r];
        long full = (k - start) / (i - start);
        int rest = (int) ((k - start) % (i - start));
        long cycle = pre[i] - pre[start];
        return full * cycle + pre[start + rest];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int p = in.nextInt();
        int q = in.nextInt();
        int d = in.nextInt();
        long k = in.nextLong();
        System.out.println(countDigit(p, q, d, k));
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
