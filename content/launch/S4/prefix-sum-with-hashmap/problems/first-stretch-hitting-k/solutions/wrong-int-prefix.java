import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the running prefix in an int. With values near 10^9 the prefix passes 2^31 - 1
    // after 3 days and wraps around, so the lookup pre - k searches for the wrong value.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        HashMap<Long, Integer> last = new HashMap<>();
        last.put(0L, 0);
        int pre = 0;
        for (int r = 1; r <= n; r++) {
            pre += in.nextInt();
            Integer d = last.get((long) pre - k);
            if (d != null) {
                System.out.println((d + 1) + " " + r);
                return;
            }
            last.put((long) pre, r);
        }
        System.out.println(-1);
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
