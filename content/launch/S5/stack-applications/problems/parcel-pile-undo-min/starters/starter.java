import java.io.*;
import java.util.*;

public class Main {
    // Keep the pile as a stack, plus a stack of changes that can still be undone.
    // Every method must be O(1): do not scan the pile.

    // Put a parcel of weight w on top, and remember the change.
    static void pushParcel(int w) {
        // TODO: your code here
    }

    // Take the top parcel off, and remember the change. On an empty pile do nothing.
    static void popParcel() {
        // TODO: your code here
    }

    // Cancel the newest change not undone yet. Return "push" or "pop" (what was undone), or "" if none.
    static String undoLast() {
        // TODO: your code here
        return "";
    }

    // Return the lightest weight in the pile, or -1 if the pile is empty.
    static int lightest() {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
