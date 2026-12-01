import java.io.*;
import java.util.*;

// Mistake: a count array of size n + 1 indexed by the raw score. A score above n (a century
// in a 10-innings season) is outside the array: ArrayIndexOutOfBoundsException.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] cnt = new int[n + 1];
        for (int i = 0; i < n; i++) cnt[in.nextInt()]++;
        int atleast = 0, ans = 0;
        for (int h = n; h >= 1; h--) {
            atleast += cnt[h];
            if (atleast >= h) {
                ans = h;
                break;
            }
        }
        System.out.println(ans);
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
