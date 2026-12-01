import java.io.*;
import java.util.*;

public class Main {
    static ArrayList<Integer> out = new ArrayList<>();  // the numbers called out, in order

    // Add 1, 2, ..., n to out, in this order, using recursion (no loop).
    // Base case: n == 0. Recursive case: count up to n - 1 first, then add n.
    static void countUp(int n) {
        // TODO: your code here
        return;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        countUp(n);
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
