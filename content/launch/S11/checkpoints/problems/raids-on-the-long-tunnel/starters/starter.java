import java.io.*;
import java.util.*;

public class Main {
    static class Block {
        long a, b, size;  // left = a + now, right = b - now, unless that side is a wall
        int born, speed;
        boolean wallLeft, wallRight;
    }

    // Raid i happens at minute t[i] on cells l[i]..r[i]. Return the q counts.
    static long[] hidingPlaces(int w, int[] t, int[] l, int[] r) {
        // TODO: your code here
        return new long[t.length];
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
