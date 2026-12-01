import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int x = in.nextInt();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        // Wrong: the distance fits in an int (at most 2 * 10^9), but d * 131072 is computed in int
        // before it is stored in the long, so it wraps; the order of keys breaks. The total is an int too.
        long[] keys = new long[n];
        for (int i = 0; i < n; i++) {
            int d = Math.abs(p[i] - x);
            keys[i] = d * 131072 + i;
        }
        Arrays.sort(keys);
        int total = 0;
        int van = 0;
        for (int j = 0; j < k; j++) {
            int i = (int) (keys[j] & 131071);
            total += Math.abs(p[i] - x);
            van = i + 1;
        }
        System.out.println(van + " " + total);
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
