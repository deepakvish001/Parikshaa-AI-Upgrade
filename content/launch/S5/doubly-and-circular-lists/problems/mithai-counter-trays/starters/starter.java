import java.io.*;
import java.util.*;

public class Main {
    // Keep two doubly linked lists (class 1 and class 2), most recently used first, and a map
    // from key to node. Real nodes, or an array pool with sentinels, both work.
    static int cap = 0;

    // Return the value of the tray, or -1 if it is not on the counter. A hit is a use.
    static int getTray(int key) {
        // TODO: your code here
        return 0;
    }

    // Add or update the tray. If a new tray comes and the counter is full, first remove the
    // least recently used tray of class 1, or of class 2 if there is no class 1 tray.
    static void putTray(int key, int value, int cls) {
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
