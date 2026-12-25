import java.io.*;
import java.util.*;

public class Main {
    static final long P = 998244353L;

    static long inverseOf(long x) {
        long result = 1, e = P - 2;
        while (e > 0) {
            if ((e & 1) == 1) result = result * x % P;
            x = x * x % P;
            e >>= 1;
        }
        return result;
    }

    // Scene v takes t[v] minutes; follow-up i goes from a[i] to b[i] with weight w[i]. Return {average, variance} mod P.
    static long[] shootStats(int n, long[] t, int[] a, int[] b, int[] w) {
        int m = a.length;
        int[] head = new int[n + 1], next = new int[m], waiting = new int[n + 1], order = new int[n];
        Arrays.fill(head, -1);
        for (int i = 0; i < m; i++) {
            next[i] = head[a[i]];
            head[a[i]] = i;
            waiting[b[i]]++;
        }
        int size = 0;
        for (int v = 1; v <= n; v++)
            if (waiting[v] == 0) order[size++] = v;
        for (int i = 0; i < size; i++)
            for (int e = head[order[i]]; e >= 0; e = next[e])
                if (--waiting[b[e]] == 0) order[size++] = b[e];
        long[] first = new long[n + 1], second = new long[n + 1];
        for (int i = n - 1; i >= 0; i--) {
            int v = order[i];
            long total = 0, mean = 0, square = 0;
            for (int e = head[v]; e >= 0; e = next[e]) {
                total += w[e];
                mean = (mean + w[e] * first[b[e]]) % P;
                square = (square + w[e] * second[b[e]]) % P;
            }
            if (total > 0) {
                long share = inverseOf(total % P);
                mean = mean * share % P;
                square = square * share % P;
            }
            first[v] = (t[v] + mean) % P;
            second[v] = (t[v] * t[v] + 2 * t[v] * mean + square) % P;  // viz: scene
        }
        return new long[] {first[1], (second[1] - first[1] * first[1] % P + P) % P};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] t = new long[n + 1];
        for (int i = 1; i <= n; i++) t[i] = in.nextInt();
        int[] a = new int[m], b = new int[m], w = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        long[] answer = shootStats(n, t, a, b, w);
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
