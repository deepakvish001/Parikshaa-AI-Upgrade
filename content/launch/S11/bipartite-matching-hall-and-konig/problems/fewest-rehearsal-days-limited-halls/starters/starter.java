import java.io.*;
import java.util.*;

public class Main {

    // pairs holds {x, y}, numbered from 1. Return {days, day of rehearsal 1, day of rehearsal 2, ...}.
    static int[] planRehearsals(int a, int b, int k, int[][] pairs) {
        // TODO: your code here
        return new int[pairs.length + 1];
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
