import java.io.*;
import java.util.*;

public class Main {
    // val[i] is the digit on slip i, nxt[i] the next slip (0 = none); both numbers start with the most
    // significant digit. Make the slips of the sum in the unused slots freeSlot, freeSlot + 1, ... and return
    // the first slip of the sum, most significant digit first. Do not turn the numbers into integers.
    static int addLists(int[] val, int[] nxt, int headA, int headB, int freeSlot) {
        // TODO: your code here
        return 0;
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
