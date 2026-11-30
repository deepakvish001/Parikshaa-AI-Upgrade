import java.io.*;
import java.util.*;

public class Main {
    // Total of a[i], a[i + 1], ..., a[n - 1]. Only the reference to the array is passed, no copy.
    static long sumFrom(long[] a, int i) {
        // Base case: i == n means nothing is left, and an empty part adds 0.
        if (i == a.length) {
            return 0;  // viz: base
        }
        // Leap of faith: sumFrom(a, i + 1) is the total of a[i + 1 ..]. Add a[i] to it.
        long rest = sumFrom(a, i + 1);  // viz: back
        return a[i] + rest;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int k = 0; k < n; k++) a[k] = in.nextLong();
        long answer = sumFrom(a, 0);
        StringBuilder out = new StringBuilder();
        out.append(answer).append('\n');  // viz: print
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
