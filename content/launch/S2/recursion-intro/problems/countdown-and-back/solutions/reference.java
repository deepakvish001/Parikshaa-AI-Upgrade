import java.io.*;
import java.util.*;

public class Main {
    static ArrayList<Integer> out = new ArrayList<>();  // the step numbers called, in order

    static void downAndBack(int n) {
        // Base case: no steps left, so turn around.
        if (n == 0) {
            return;  // viz: base
        }
        out.add(n);  // viz: down
        // Leap of faith: downAndBack(n - 1) does the whole trip below step n.
        downAndBack(n - 1);
        out.add(n);  // viz: up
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
