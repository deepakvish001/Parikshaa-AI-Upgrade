import java.io.*;
import java.util.*;

public class Main {
    static long moves = 0;

    // Return one sorted array with all the numbers of the sorted arrays a and b.
    static int[] mergeTwo(int[] a, int[] b) {
        // TODO: your code here
        return new int[0];
    }

    // Merge the lists in rounds of pairs (1, 2), (3, 4), ...; an odd last list waits at the end.
    // Return the one sorted list and put the total number of moves in moves.
    static int[] mergeRounds(List<int[]> lists) {
        // TODO: your code here
        return new int[0];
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
