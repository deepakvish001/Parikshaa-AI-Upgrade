import java.io.*;
import java.util.*;

public class Main {
    // Suggested state: a ring a of cap slots (cap = q is enough), the physical front slot head, size people,
    // and rev = true when the line has turned round an odd number of times.
    static int cap = 1;
    static int[] a;
    static int head = 0, size = 0;
    static boolean rev = false;

    // Student x joins at the end the counter is serving now.
    static void joinFront(int x) {
        // TODO: your code here
    }

    // Student x joins at the far end of the line.
    static void joinBack(int x) {
        // TODO: your code here
    }

    // The student at the front is served and leaves: return them, or -1 if the line is empty.
    static int leaveFront() {
        // TODO: your code here
        return -1;
    }

    // The student at the far end leaves: return them, or -1 if the line is empty.
    static int leaveBack() {
        // TODO: your code here
        return -1;
    }

    // The counter moves to the other end of the line: the front becomes the back. Must be O(1).
    static void aboutTurn() {
        // TODO: your code here
    }

    // Return the i-th student from the front, or -1 if fewer than i are in the line.
    static int personAt(long i) {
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
