import java.io.*;
import java.util.*;

public class Main {
    static int songAt(int n, int[] d, long t) {
        long total = 0;
        for (int x : d) total += x;
        long r = (t - 1) % total;
        int i = 0;
        while (r >= d[i]) {
            r -= d[i];  // viz: skip
            i++;
        }
        return i + 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long t = in.nextLong();
        int[] d = new int[n];
        for (int i = 0; i < n; i++) d[i] = in.nextInt();
        System.out.println(songAt(n, d, t));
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
