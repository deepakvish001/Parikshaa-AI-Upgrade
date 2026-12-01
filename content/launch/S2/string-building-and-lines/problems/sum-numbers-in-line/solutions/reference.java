import java.io.*;
import java.util.*;

public class Main {
    // A word is a number only if every character is a digit: "a12" and "12b" are not.
    static boolean isNumber(String w) {
        for (int i = 0; i < w.length(); i++) {
            char ch = w.charAt(i);
            if (ch < '0' || ch > '9') return false;
        }
        return true;
    }

    static long lineTotal(String line) {
        StringTokenizer st = new StringTokenizer(line);
        long total = 0;
        while (st.hasMoreTokens()) {
            String w = st.nextToken();
            if (isNumber(w)) {
                total += Long.parseLong(w);  // viz: add
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = Integer.parseInt(in.nextLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            String line = in.nextLine();
            long answer = lineTotal(line);
            out.append(answer).append('\n');  // viz: print
        }
        System.out.print(out);
    }
}

// Reads input fast: in.nextInt() / in.nextLong() give the next number, in.nextLine() one whole line.
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    String nextLine() throws IOException {
        st = null;
        return br.readLine();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
