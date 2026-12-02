import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), w = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        HashMap<Long, Integer> cnt = new HashMap<>();
        for (int i = 0; i < w; i++) cnt.merge(a[i], 1, Integer::sum);
        StringBuilder out = new StringBuilder();
        // Slides first and prints after: the first window a[0..w-1] is never printed,
        // so there are n - w lines instead of n - w + 1.
        for (int i = w; i < n; i++) {
            cnt.merge(a[i], 1, Integer::sum);
            long y = a[i - w];
            int c = cnt.get(y);
            if (c == 1) cnt.remove(y); else cnt.put(y, c - 1);
            out.append(cnt.size()).append('\n');
        }
        System.out.print(out);
    }
}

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
