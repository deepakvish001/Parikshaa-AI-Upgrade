import java.io.*;
import java.util.*;

public class Main {
    static int feels(int t, int h) {
        return h > 60 ? t + (h - 60) / 4 : t;
    }

    static int hotDays(int[] t, int[] h, int limit) {
        int days = 0;
        for (int i = 0; i < t.length; i++) {
            if (feels(t[i], h[i]) >= limit) days++;  // viz: day
        }
        return days;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), limit = in.nextInt();
        int[] t = new int[n], h = new int[n];
        for (int i = 0; i < n; i++) t[i] = in.nextInt();
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        System.out.println(hotDays(t, h, limit));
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
