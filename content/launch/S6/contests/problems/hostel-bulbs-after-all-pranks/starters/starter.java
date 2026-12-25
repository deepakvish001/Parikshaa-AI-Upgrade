import java.io.*;
import java.util.*;

public class Main {
    // parent[i] is the room that feeds room i, for i = 2..n. Room i is lights.charAt(i - 1).
    static String finalLights(int n, int[] parent, String lights, int[] pressed) {
        // TODO: your code here
        return lights;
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
