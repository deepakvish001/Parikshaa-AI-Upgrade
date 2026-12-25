import java.io.*;
import java.util.*;

public class Main {
    // first is line 1. Return line n.
    static String lineAt(String first, int n) {
        String line = first;
        for (int step = 1; step < n; step++) {
            StringBuilder out = new StringBuilder();
            int i = 0;
            while (i < line.length()) {
                int j = i;
                while (j < line.length() && line.charAt(j) == line.charAt(i)) j++;
                out.append(j - i).append(line.charAt(i));  // viz: block
                i = j;
            }
            line = out.toString();
        }
        return line;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String first = in.next();
        System.out.println(lineAt(first, n));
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
