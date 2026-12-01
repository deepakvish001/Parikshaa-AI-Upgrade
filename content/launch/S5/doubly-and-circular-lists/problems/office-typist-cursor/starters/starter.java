import java.io.*;
import java.util.*;

public class Main {
    // Keep the text as a doubly linked list: real nodes, or an array pool
    // (ch[k], prv[k], nxt[k]). Sentinels at both ends make every case the same.
    // cur is the node just left of the cursor.
    static char[] ch = new char[200005];
    static int[] prv = new int[200005], nxt = new int[200005];
    static int cur = 0;

    // Type the letter c at the cursor; the cursor ends up right after it.
    static void insertChar(char c) {
        // TODO: your code here
    }

    // Delete the letter left of the cursor, if there is one.
    static void backspace() {
        // TODO: your code here
    }

    static void moveLeft() {
        // TODO: your code here
    }

    static void moveRight() {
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
