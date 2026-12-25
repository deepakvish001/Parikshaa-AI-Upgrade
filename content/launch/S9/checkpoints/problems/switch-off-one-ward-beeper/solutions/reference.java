import java.io.*;
import java.util.*;

public class Main {
    // a[0..n-1] are the beep intervals. Return {machine number from 1, L / L'}.
    static long[] bestSwitch(int n, int[] a) {
        final int top = 1000001;
        int[] spf = new int[top];
        int[] first = new int[top];
        int[] second = new int[top];
        for (int i = 2; i < top; i++)
            if (spf[i] == 0)
                for (int j = i; j < top; j += i)
                    if (spf[j] == 0) spf[j] = i;
        for (int v : a) {
            for (int x = v; x > 1;) {
                int p = spf[x], e = 0;
                while (x % p == 0) {
                    x /= p;
                    e++;
                }
                if (e > first[p]) {
                    second[p] = first[p];
                    first[p] = e;
                } else if (e > second[p]) {
                    second[p] = e;
                }
            }
        }
        long machine = 1, best = 1;
        for (int i = 0; i < n; i++) {
            long value = 1;
            for (int x = a[i]; x > 1;) {
                int p = spf[x], e = 0;
                while (x % p == 0) {
                    x /= p;
                    e++;
                }
                if (e == first[p])
                    for (int t = second[p]; t < e; t++) value *= p;
            }
            if (value > best) {  // viz: judge
                machine = i + 1;
                best = value;
            }
        }
        return new long[] {machine, best};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        long[] res = bestSwitch(n, a);
        System.out.println(res[0] + " " + res[1]);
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
