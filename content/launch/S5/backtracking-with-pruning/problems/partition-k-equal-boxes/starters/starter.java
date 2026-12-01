import java.io.*;
import java.util.*;

public class Main {
    static int k, target;
    static int[] lineW;      // weights along the line, heaviest first
    static boolean[] used;   // used[p]: parcel at line position p is already in a truck
    static int[] truck;      // truck[p]: truck number (1..k) of line position p

    // Start truck t with the first free parcel of the line, then call loadTruck.
    // Return true when every parcel gets a truck.
    static boolean openTruck(int t) {
        // TODO: your code here
        return false;
    }

    // Add parcels from line position start on to truck t, which already carries load.
    // When the truck is exactly full, call openTruck(t + 1).
    static boolean loadTruck(int t, int start, int load, int[] freeAfter) {
        // TODO: your code here
        return false;
    }

    // Return the truck (1..k) of every parcel in input order, or null when no packing exists.
    static int[] packTrucks(int[] w, int kk) {
        // TODO: your code here
        return null;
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
