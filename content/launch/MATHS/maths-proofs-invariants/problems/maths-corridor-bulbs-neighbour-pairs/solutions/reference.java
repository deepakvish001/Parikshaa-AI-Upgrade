import java.io.*;
import java.util.*;

public class Main {
    // bulbs is a string of '0' and '1'. Return the fewest presses, or -1.
    static long minPresses(int n, String bulbs) {
        int odd = 0;
        long presses = 0;
        for (int i = 0; i < n; i++) {
            if (bulbs.charAt(i) == '1') odd ^= 1;
            presses += odd;  // viz: walk
        }
        return odd == 1 ? -1 : presses;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String bulbs = in.next();
        System.out.println(minPresses(n, bulbs));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
