import java.io.*;
import java.util.*;

public class Main {
    static long ear(long[] x, long[] y, int a, int b, int c) {
        return Math.abs((x[b] - x[a]) * (y[c] - y[a]) - (y[b] - y[a]) * (x[c] - x[a]));
    }

    static long gcd(long a, long b) {
        return b == 0 ? Math.abs(a) : gcd(b, a % b);
    }

    // Stone i + 1 is at (x[i], y[i]). Return {last stone removed, saplings}.
    static long[] trimPlot(int k, long[] x, long[] y) {
        int n = x.length;
        int[] before = new int[n], after = new int[n];
        for (int i = 0; i < n; i++) {
            before[i] = (i + n - 1) % n;
            after[i] = (i + 1) % n;
        }
        long[] area = new long[n];
        TreeSet<long[]> order = new TreeSet<>((p, q) -> p[0] != q[0] ? Long.compare(p[0], q[0]) : Long.compare(p[1], q[1]));
        for (int i = 0; i < n; i++) {
            area[i] = ear(x, y, before[i], i, after[i]);
            order.add(new long[] {area[i], i});
        }
        long last = 0;
        for (int step = 0; step < k; step++) {
            int i = (int) order.pollFirst()[1];
            last = i + 1;
            int a = before[i], c = after[i];
            after[a] = c;
            before[c] = a;
            for (int j : new int[] {a, c}) {
                order.remove(new long[] {area[j], j});
                area[j] = ear(x, y, before[j], j, after[j]);  // viz: cut
                order.add(new long[] {area[j], j});
            }
        }
        int start = (int) order.first()[1], i = start;
        long twice = 0, edge = 0;
        do {
            int j = after[i];
            twice += x[i] * y[j] - y[i] * x[j];
            edge += gcd(x[j] - x[i], y[j] - y[i]);
            i = j;
        } while (i != start);
        return new long[] {last, (Math.abs(twice) - edge) / 2 + 1};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long[] x = new long[n], y = new long[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextLong();
            y[i] = in.nextLong();
        }
        long[] answer = trimPlot(k, x, y);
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
