import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest finishing minute modulo 1000000007.
    static long lastMinute(int[] a, int[] b) {
        long[][] people = new long[a.length][];
        for (int i = 0; i < a.length; i++) people[i] = new long[] {a[i], b[i]};
        Arrays.sort(people, (x, y) -> Long.compare(x[0] * y[1], y[0] * x[1]));
        long now = 0;
        for (long[] p : people) now = (now * (p[1] + 1) + p[0]) % 1000000007L;  // viz: dress
        return now;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        int[] b = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(lastMinute(a, b));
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
