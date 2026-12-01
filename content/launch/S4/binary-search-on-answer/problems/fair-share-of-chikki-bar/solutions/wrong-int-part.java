import java.io.*;
import java.util.*;

// Wrong: keeps the sweetness of the part being built in an int. With pieces near 10^9 a part
// passes 2^31 - 1 after 3 pieces, wraps to a negative number, and the cut comes too late or never.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] s = new int[n];
        long total = 0;
        for (int i = 0; i < n; i++) {
            s[i] = in.nextInt();
            total += s[i];
        }
        long need = k + 1;
        long lo = 1, hi = total / need, ans = 1;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            long cnt = 0;
            int cur = 0;
            for (int v : s) {
                cur += v;
                if (cur >= mid) {
                    cnt++;
                    cur = 0;
                }
            }
            if (cnt >= need) {
                ans = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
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
