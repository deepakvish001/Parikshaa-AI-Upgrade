import java.io.*;
import java.util.*;

public class Main {
    // One shelf: an array a of cap slots shared by two stacks.
    // Aman (side 0) fills it from the left end, Bilal (side 1) from the right end.
    static int[] a;
    static int cap = 0, sa = 0, sb = 0;  // sa, sb = how many books Aman and Bilal have

    // Put book x on top of this side's stack. Return false if the shelf is full, else true.
    static boolean putBook(int side, int x) {
        // TODO: your code here
        return false;
    }

    // Take this side's top book and return its number, or -1 if this side has no book.
    static int takeBook(int side) {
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
