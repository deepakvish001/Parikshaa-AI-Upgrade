import java.io.*;
import java.util.*;

public class Main {
    // Return the roll numbers (1-based) of the k students whose houses h[i] are closest to the
    // stop T, closest first; on equal distance the smaller roll number comes first.
    // Suggested: a PriorityQueue<long[]> of size k with a comparator that uses Long.compare.
    static int[] closestK(long[] h, long T, int k) {
        // TODO: your code here
        return new int[0];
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
