import java.io.*;
import java.util.*;

// Wrong: sorts the poles by height and finds the shortest pole that is still tall enough, then
// prints its number. That is the best-fitting pole, not the first one along the road: a taller pole
// nearer to pole 1 is skipped.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] key = new long[n];   // height * 2^20 + position, so sorting sorts by height, then position
        for (int i = 0; i < n; i++) key[i] = ((long) in.nextInt() << 20) | (i + 1);
        Arrays.sort(key);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int h = in.nextInt();
            int lo = 0, hi = n - 1, ans = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if ((key[mid] >> 20) >= h) {
                    ans = (int) (key[mid] & ((1 << 20) - 1));
                    hi = mid - 1;
                } else {
                    lo = mid + 1;
                }
            }
            out.append(ans).append('\n');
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
}
