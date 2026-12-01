import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String s = in.next();
        // |x| and |y| never pass n <= 2 * 10^5. Shift both by OFF so they are 0..400000, then
        // key = (x + OFF) * M + (y + OFF) with M = 400001 is different for different cells.
        // The key reaches about 1.6 * 10^11: the (long) cast makes the multiplication 64-bit.
        final int OFF = 200000, M = 400001;
        HashSet<Long> seen = new HashSet<>(2 * (n + 1));
        int x = 0, y = 0;
        seen.add((long) (x + OFF) * M + (y + OFF));  // the start counts as visited
        int repeats = 0;
        for (int i = 0; i < n; i++) {
            char c = s.charAt(i);
            if (c == 'U') y++;
            else if (c == 'D') y--;
            else if (c == 'L') x--;
            else x++;
            long key = (long) (x + OFF) * M + (y + OFF);
            if (seen.contains(key)) {
                repeats++;  // viz: old
            } else {
                seen.add(key);  // viz: new
            }
        }
        System.out.println(seen.size());
    }
}

// Reads tokens fast. You only call in.nextInt() / in.next().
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
