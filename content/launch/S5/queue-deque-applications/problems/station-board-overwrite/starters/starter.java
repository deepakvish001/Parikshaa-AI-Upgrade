import java.io.*;
import java.util.*;

public class Main {
    // The board: an array slots of size n, front = slot of the oldest number, count = how many numbers are stored.
    static int n;
    static int[] slots;
    static int front = 0, count = 0;

    // Store x as the newest number. If the board is full, x replaces the oldest number.
    static void addNumber(int x) {
        // TODO: your code here
    }

    // Remove the oldest number and return it, or -1 if the board is empty.
    static int dropOldest() {
        // TODO: your code here
        return -1;
    }

    // Return the k-th oldest stored number (k = 1 is the oldest), or -1 if fewer than k are stored.
    static int kthOldest(long k) {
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
