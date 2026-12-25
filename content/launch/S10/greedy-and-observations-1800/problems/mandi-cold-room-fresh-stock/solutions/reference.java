import java.io.*;
import java.util.*;

public class Main {
    static long cratesSold(int L, long C, long[] a, long[] b) {
        int n = a.length;
        long[] left = new long[n];
        int head = 0;
        long stored = 0, sold = 0;
        for (int day = 0; day < n; day++) {
            left[day] = a[day];
            stored += a[day];
            long want = b[day];
            while (want > 0 && head <= day) {
                long take = Math.min(want, left[head]);
                left[head] -= take;
                want -= take;
                stored -= take;
                sold += take;
                if (left[head] == 0) head++;
            }
            int old = day - L + 1;  // viz: night
            if (old >= head) {
                stored -= left[old];
                head = old + 1;
            }
            while (stored > C) {
                long cut = Math.min(stored - C, left[head]);
                left[head] -= cut;
                stored -= cut;
                if (left[head] == 0) head++;
            }
        }
        return sold;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int L = in.nextInt();
        long C = in.nextLong();
        long[] a = new long[n];
        long[] b = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        for (int i = 0; i < n; i++) b[i] = in.nextLong();
        System.out.println(cratesSold(L, C, a, b));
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
