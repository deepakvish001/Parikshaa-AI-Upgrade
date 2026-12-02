import java.io.*;
import java.util.*;

// Mistake: for the even split it only checks that n is even and n >= k. But k - 1 coaches of 2
// already take 2k - 2 students, so the last coach can get 0 or less (n = 8, k = 5 gives 2 2 2 2 0).
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            int k = in.nextInt();
            long leftOdd = n - (k - 1);
            if (leftOdd >= 1 && leftOdd % 2 == 1) {
                out.append("YES\n");
                for (int i = 0; i < k - 1; i++) out.append("1 ");
                out.append(leftOdd).append('\n');
            } else if (n % 2 == 0 && n >= k) {
                out.append("YES\n");
                for (int i = 0; i < k - 1; i++) out.append("2 ");
                out.append(n - 2L * (k - 1)).append('\n');
            } else {
                out.append("NO\n");
            }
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

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
