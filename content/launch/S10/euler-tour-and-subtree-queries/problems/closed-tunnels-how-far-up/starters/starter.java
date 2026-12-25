import java.io.*;
import java.util.*;

public class Main {
    static int[] tree, tin;

    // parent[v] for v = 2..n; event i is (kind[i], at[i]). Return the answers of the type 2 events.
    static List<Integer> highestReach(int n, int[] parent, int[] kind, int[] at) {
        // TODO: your code here
        return new ArrayList<>();
    }

    // add helper methods here if you need them

    public static void main(String[] args) throws IOException {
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
