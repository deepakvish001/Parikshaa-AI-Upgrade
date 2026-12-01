import java.io.*;
import java.util.*;

public class Main {
    // The ring: slots (size cap), front = slot of the oldest item, count = items stored. 0 marks a free slot.
    static int[] slots;
    static int cap = 0, front = 0, count = 0;
    static long copies = 0;  // items copied by all the growths so far

    // Make a ring twice as big and copy the items in queue order into slots 0..count-1; front becomes 0.
    static void grow() {
        // TODO: your code here
    }

    // Add x at the rear. If the ring is full, grow it first.
    static void pushItem(int x) {
        // TODO: your code here
    }

    // Remove the oldest item, free its slot and return it, or return -1 if the ring is empty.
    static int popItem() {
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
