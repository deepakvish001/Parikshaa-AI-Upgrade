import java.io.*;
import java.util.*;

public class Main {
    static ArrayList<Integer> out = new ArrayList<>();  // the numbers called out, in order

    static void countUp(int n) {
        // Base case: counting up to 0 says nothing.
        if (n == 0) {
            return;  // viz: base
        }
        // Leap of faith: countUp(n - 1) says 1 .. n - 1. We say n after it, on the way back up.
        countUp(n - 1);
        out.add(n);  // viz: say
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
