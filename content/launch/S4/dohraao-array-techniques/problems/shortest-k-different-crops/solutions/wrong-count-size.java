import java.io.*;
import java.util.*;

// Wrong: the count array has 100000 slots, indexes 0..99999, so crop code 100000 is out of range.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] cnt = new int[100000];
        int kinds = 0, best = n + 1, l = 0;
        for (int r = 0; r < n; r++) {
            if (++cnt[a[r]] == 1) kinds++;
            while (kinds >= k) {
                best = Math.min(best, r - l + 1);
                if (--cnt[a[l]] == 0) kinds--;
                l++;
            }
        }
        System.out.println(best <= n ? best : -1);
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
}
