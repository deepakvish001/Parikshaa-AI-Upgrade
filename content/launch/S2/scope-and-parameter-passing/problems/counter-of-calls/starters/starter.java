import java.io.*;
import java.util.*;

public class Main {
    static int rings = 0;  // static field: every method of Main can see it

    // A new day starts: set rings back to 0.
    static void newDay() {
        // TODO: your code here
    }

    // Called once for every vehicle. Add 1 to rings when speed is above limit.
    static void ring(int speed, int limit) {
        // TODO: your code here
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), limit = in.nextInt();
            newDay();
            for (int i = 0; i < n; i++) ring(in.nextInt(), limit);
            out.append(rings).append('\n');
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
