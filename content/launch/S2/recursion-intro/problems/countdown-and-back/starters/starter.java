import java.io.*;
import java.util.*;

public class Main {
    static ArrayList<Integer> out = new ArrayList<>();  // the step numbers called, in order

    // Add n, n - 1, ..., 1 and then 1, 2, ..., n to out, using recursion (no loop).
    // Base case: n == 0. Recursive case: add n, do the trip for n - 1, add n again.
    static void downAndBack(int n) {
        // TODO: your code here
        return;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        downAndBack(n);
        StringBuilder line = new StringBuilder();
        for (int k = 0; k < out.size(); k++) {
            if (k > 0) line.append(' ');
            line.append(out.get(k));
        }
        System.out.println(line);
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
