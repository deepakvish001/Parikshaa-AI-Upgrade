import java.io.*;
import java.util.*;

public class Main {
    static long[] fareRange(int k, int j, long[] w) {
        Arrays.sort(w);
        int n = w.length;
        int t = n / k;
        long low = 0, high = 0;
        for (int i = 1; i <= t; i++) {
            low += w[i * j - 1];  // viz: low
            high += w[n - i * (k - j + 1)];  // viz: high
        }
        return new long[] {low, high};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int j = in.nextInt();
        long[] w = new long[n];
        for (int i = 0; i < n; i++) w[i] = in.nextLong();
        long[] answer = fareRange(k, j, w);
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
