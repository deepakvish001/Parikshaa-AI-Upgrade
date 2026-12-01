import java.io.*;
import java.util.*;

public class Main {
    static ArrayDeque<Long> groups = new ArrayDeque<>();  // group sizes in line order, the first group at the front

    // A bus with c seats arrives. Let groups board by the rule and return how many students got on.
    static long boardBus(long c) {
        // TODO: your code here
        return 0;
    }

    // Return how many groups are still waiting.
    static int groupsLeft() {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
