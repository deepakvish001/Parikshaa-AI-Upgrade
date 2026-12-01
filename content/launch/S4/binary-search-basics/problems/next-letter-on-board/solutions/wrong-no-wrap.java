import java.io.*;
import java.util.*;

// Mistake: forgets the wrap. When no label comes after the query letter, idx stays -1, and
// s[-1] is read: ArrayIndexOutOfBoundsException.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        char[] s = in.next().toCharArray();
        char[] t = in.next().toCharArray();
        StringBuilder ans = new StringBuilder(q);
        for (char c : t) {
            int lo = 0, hi = n - 1, idx = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (s[mid] > c) {
                    idx = mid;
                    hi = mid - 1;
                } else {
                    lo = mid + 1;
                }
            }
            ans.append(s[idx]);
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
