import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String s = in.next();
        // Shift x and y by OFF so they are never negative; M = 400001 is larger than any shifted y,
        // so key = (x + OFF) * M + (y + OFF) is different for different tiles. The (long) cast on
        // the first factor makes the multiplication 64-bit.
        final int OFF = 200000, M = 400001;
        HashSet<Long> seen = new HashSet<>(2 * (n + 1));
        int x = 0, y = 0;
        seen.add((long) (x + OFF) * M + (y + OFF));  // the start is a tile the robot has already stood on
        int ans = -1;
        for (int i = 0; i < n; i++) {
            char c = s.charAt(i);
            if (c == 'U') y++;
            else if (c == 'D') y--;
            else if (c == 'L') x--;
            else x++;
            long key = (long) (x + OFF) * M + (y + OFF);
            // Check first, then add: the new tile must not find itself.
            if (seen.contains(key)) {
                ans = i + 1;  // viz: found
                break;
            }
            seen.add(key);  // viz: new
        }
        System.out.println(ans);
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
