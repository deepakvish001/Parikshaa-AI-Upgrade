import java.io.*;
import java.util.*;

public class Main {
    static List<Integer> solve(int n, int[] votes) {
        // TODO: return the ids with more than n / 3 votes, in increasing order (empty if none).
        return new ArrayList<>();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] votes = new int[n];
        for (int i = 0; i < n; i++) votes[i] = in.nextInt();
        List<Integer> w = solve(n, votes);
        // TODO: print -1 when w is empty
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < w.size(); i++) {
            if (i > 0) out.append(' ');
            out.append(w.get(i));
        }
        System.out.println(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
