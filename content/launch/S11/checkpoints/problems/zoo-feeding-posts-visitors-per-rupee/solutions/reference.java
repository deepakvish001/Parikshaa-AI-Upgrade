import java.io.*;
import java.util.*;

public class Main {
    static long common(long a, long b) {
        return b == 0 ? a : common(b, a % b);
    }

    // Return {p, q} in lowest terms.
    static long[] bestRatio(int w, int[] s, int[] c) {
        int n = s.length;
        long p = 0, q = 1;
        long[] best = new long[n + 1], seen = new long[n + 1], paid = new long[n + 1];
        int[] window = new int[n + 1];
        while (true) {
            int head = 0, tail = 1;
            window[0] = 0;
            for (int i = 1; i <= n; i++) {
                if (window[head] < i - w) head++;
                int j = window[head];
                best[i] = best[j] + s[i - 1] * q - p * c[i - 1];  // viz: post
                seen[i] = seen[j] + s[i - 1];
                paid[i] = paid[j] + c[i - 1];
                while (tail > head && best[window[tail - 1]] <= best[i]) tail--;
                window[tail++] = i;
            }
            int end = n - w + 1;
            for (int i = end; i <= n; i++)
                if (best[i] > best[end]) end = i;
            if (best[end] <= 0) return new long[] {p, q};
            long g = common(seen[end], paid[end]);
            p = seen[end] / g;
            q = paid[end] / g;  // viz: better
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), w = in.nextInt();
        int[] s = new int[n], c = new int[n];
        for (int i = 0; i < n; i++) s[i] = in.nextInt();
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        long[] answer = bestRatio(w, s, c);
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
