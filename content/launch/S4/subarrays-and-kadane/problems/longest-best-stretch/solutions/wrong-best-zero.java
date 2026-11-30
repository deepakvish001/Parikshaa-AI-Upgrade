import java.io.*;
import java.util.*;

// Mistake: starts best at 0 with length 0, as if an empty block were allowed. When every day
// loses money, no block reaches 0, and it prints "0 0".
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long cur = 0, best = 0;
        int curLen = 0, bestLen = 0;
        for (int i = 0; i < n; i++) {
            long x = in.nextLong();
            if (cur >= 0 && curLen > 0) {
                cur += x;
                curLen++;
            } else {
                cur = x;
                curLen = 1;
            }
            if (cur > best || (cur == best && curLen > bestLen)) {
                best = cur;
                bestLen = curLen;
            }
        }
        System.out.println(best + " " + bestLen);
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
