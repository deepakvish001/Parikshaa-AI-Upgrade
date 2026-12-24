import java.io.*;
import java.util.*;

public class Main {
    static long slide(int[] q, int[] ends, long[] v, int i, int width) {
        while (ends[1] > ends[0] && v[q[ends[1] - 1]] >= v[i - 1]) ends[1]--;
        q[ends[1]++] = i - 1;
        if (q[ends[0]] < i - width) ends[0]++;
        return v[q[ends[0]]];
    }

    static long cheapestDrive(int[] fee, int k, int m) {
        // TODO: your code here
        return -1;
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
