import java.io.*;
import java.util.*;

// Mistake: adds the hours in an int and never stops early. At a slow speed the true total
// passes 2^31 - 1, the int wraps to a small or negative number, and a slow speed "works".
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int h = in.nextInt();
        int[] a = new int[n];
        int top = 0;
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            top = Math.max(top, a[i]);
        }
        int lo = 1, hi = top, ans = top;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            int hours = 0;
            for (int x : a) hours += (x + mid - 1) / mid;
            if (hours <= h) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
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
