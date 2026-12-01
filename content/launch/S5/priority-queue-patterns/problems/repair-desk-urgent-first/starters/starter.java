import java.io.*;
import java.util.*;

public class Main {
    static long[] arrive, need, urg;
    static long totalWait;
    static int pauses;

    // Phone j (0-based; its number is j + 1) arrives at minute arrive[j], needs need[j] minutes of work and
    // has urgency urg[j]. The technician always works on the waiting phone that comes first: higher
    // urgency, then earlier arrival, then smaller number; a more urgent arrival pauses the current repair.
    // Return the phone numbers in the order they are finished, and set totalWait and pauses.
    static int[] runDesk(int n) {
        // TODO: your code here
        return new int[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
