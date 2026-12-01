import java.io.*;
import java.util.*;

public class Main {
    static int rings = 0;  // static field: every method of Main can see it

    // A new day starts: the counter goes back to 0.
    static void newDay() {
        rings = 0;  // viz: reset
    }

    // Called once for every vehicle. It changes the shared counter, not a local copy.
    static void ring(int speed, int limit) {
        if (speed > limit) {
            rings++;  // viz: ring
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), limit = in.nextInt();
            newDay();
            for (int i = 0; i < n; i++) ring(in.nextInt(), limit);
            out.append(rings).append('\n');  // viz: print
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
