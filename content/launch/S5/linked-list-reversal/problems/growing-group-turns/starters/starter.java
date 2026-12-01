import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] is the cadet behind cadet i (0 = none); slot n + 1 is spare and you may use it as a dummy in front of
    // the head. Groups from the front have sizes 1, 2, 3, ...; reverse every full group by relinking; reverse a short
    // last group only if it has an even number of cadets. Return the new head.
    static int turnGroups(int[] nxt, int n, int head) {
        // TODO: your code here
        return head;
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
