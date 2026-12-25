import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int tubes = in.nextInt();    // the number of tubes is already read
        int each = in.nextInt();    // the shuttles in one tube are already read
        int loose = in.nextInt();    // the loose shuttles are already read

        // this runs, but gives a Wrong Answer: find and fix the bug
        int total = tubes + each + loose;
        System.out.println("Shuttles: " + total);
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
