import java.io.*;
import java.util.*;

public class Main {
    // The board shows x and must show y. Return the fewest presses.
    static int fewestPresses(int x, int y) {
        int presses = 0;
        while (y > x) {
            presses++;
            y = y % 2 == 0 ? y / 2 : y + 1;  // viz: back
        }
        return presses + x - y;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int x = in.nextInt();
        int y = in.nextInt();
        System.out.println(fewestPresses(x, y));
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
