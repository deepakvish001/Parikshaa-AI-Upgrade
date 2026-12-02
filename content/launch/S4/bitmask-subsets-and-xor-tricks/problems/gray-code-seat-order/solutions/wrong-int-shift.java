import java.io.*;
import java.util.*;

// Wrong: builds the seat bit by bit with "1 << b", an int shift. Java takes an int shift count
// mod 32, so for b >= 31 the wrong bit is set and codes with more than 31 bits get a wrong seat.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String kind = in.next();
            long val = in.nextLong();
            long ans = 0;
            if (kind.equals("pos")) {
                ans = val ^ (val >> 1);
            } else {
                long cur = 0;
                for (int b = n - 1; b >= 0; b--) {
                    cur ^= (val >> b) & 1;
                    if (cur == 1) ans |= 1 << b;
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

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
