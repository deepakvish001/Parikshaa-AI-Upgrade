import java.io.*;
import java.util.*;

public class Main {
    // Return {worst number of stranded planes, junction of the new runway}. Taxiway i joins a[i] and b[i].
    static long[] spareRunway(int n, long[] plane, int[] a, int[] b, int[] runways) {
        // TODO: your code here
        return new long[] {0, 1};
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
