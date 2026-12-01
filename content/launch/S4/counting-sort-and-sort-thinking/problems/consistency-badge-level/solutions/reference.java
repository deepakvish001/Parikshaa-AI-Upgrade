import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        // cnt[v] = innings with exactly v runs; every score above n goes to cnt[n].
        int[] cnt = new int[n + 1];
        for (int i = 0; i < n; i++) {
            int x = in.nextInt();
            cnt[Math.min(x, n)]++;
        }
        int atleast = 0;  // viz: counted
        int ans = 0;
        // Walk h down from n. atleast = how many scores are >= h. The first h that works is the largest.
        for (int h = n; h >= 1; h--) {
            atleast += cnt[h];  // viz: add
            if (atleast >= h) {
                ans = h;  // viz: found
                break;
            }
        }
        System.out.println(ans);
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
