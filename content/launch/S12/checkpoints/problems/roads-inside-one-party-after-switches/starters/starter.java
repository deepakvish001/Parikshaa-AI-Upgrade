import java.io.*;
import java.util.*;

public class Main {
    // party[0] is unused. Return the number of friendly roads after change i = (who[i], to[i]).
    static int[] friendlyRoads(int[] party, int[] a, int[] b, int[] who, int[] to) {
        // TODO: your code here
        return new int[who.length];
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
