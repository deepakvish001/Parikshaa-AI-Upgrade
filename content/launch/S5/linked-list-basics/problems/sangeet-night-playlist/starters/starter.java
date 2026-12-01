import java.io.*;
import java.util.*;

public class Main {
    // Keep the playlist as a linked list: real nodes, or an array pool (val[k], nxt[k], -1 = none).
    // Tip: a dummy node in front of the first song, and the node just before the current song.

    // Put song x right after the current song (on an empty playlist, x becomes the only song).
    static void addAfter(int x) {
        // TODO: your code here
    }

    // Remove the current song; the next song (or the first, after the last one) becomes current.
    static void deleteCurrent() {
        // TODO: your code here
    }

    // The next song becomes current; after the last song comes the first one again.
    static void moveNext() {
        // TODO: your code here
    }

    // The first song becomes current.
    static void goFirst() {
        // TODO: your code here
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
