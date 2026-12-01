import java.io.*;
import java.util.*;

public class Main {
    // An action is a number: 0..6 = that many runs, 7 = a wicket.
    static final int OUT = 7;
    static int score = 0, wk = 0;

    // A new ball: do action a. It can be undone later.
    static void newAction(int a) {
        // TODO: your code here
    }

    // Take back the newest action still in effect, if there is one.
    static void undo() {
        // TODO: your code here
    }

    // Do again the newest undone action, if there is one.
    static void redo() {
        // TODO: your code here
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
