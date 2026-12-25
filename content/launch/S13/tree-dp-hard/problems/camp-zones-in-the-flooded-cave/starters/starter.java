import java.io.*;
import java.util.*;

public class Main {

    // up[i] for i = 2..n; floods has one array of caverns for each forecast. Return the answers.
    static int[] campZones(int n, int[] up, int[][] floods) {
        // TODO: your code here
        int[] none = new int[floods.length];
        Arrays.fill(none, -1);
        return none;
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
