import java.io.*;
import java.util.*;

public class Main {
    // Suggested state: an array train with room on both sides, the coaches in train[head..tail-1],
    // and at[x] = the index of coach x, or -1 when it is not attached.
    static int[] train;
    static int head = 0, tail = 0;
    static int[] at;

    // Attach coach x next to the engine.
    static void attachFront(int x) {
        // TODO: your code here
    }

    // Attach coach x at the back of the train.
    static void attachBack(int x) {
        // TODO: your code here
    }

    // Remove the coach next to the engine and return its number, or -1 if the train is empty.
    static int detachFront() {
        // TODO: your code here
        return -1;
    }

    // Remove the last coach and return its number, or -1 if the train is empty.
    static int detachBack() {
        // TODO: your code here
        return -1;
    }

    // Return the position of coach x counted from the engine (1 = next to the engine), or -1 if it is not attached.
    static int positionOf(int x) {
        // TODO: your code here
        return -1;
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
