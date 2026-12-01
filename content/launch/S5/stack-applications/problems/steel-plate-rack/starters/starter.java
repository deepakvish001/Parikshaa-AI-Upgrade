import java.io.*;
import java.util.*;

public class Main {
    // The rack: an array a of size cap, and sz = how many plates are on it.
    static int[] a;
    static int sz = 0, cap = 0;

    // Put plate x on top. Return false if the rack is full, else true.
    static boolean pushPlate(int x) {
        // TODO: your code here
        return false;
    }

    // Remove the top plate and return its number, or -1 if the rack is empty.
    static int popPlate() {
        // TODO: your code here
        return -1;
    }

    // Return the number of the top plate without removing it, or -1 if the rack is empty.
    static int topPlate() {
        // TODO: your code here
        return -1;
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
