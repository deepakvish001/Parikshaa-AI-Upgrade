import java.io.*;
import java.util.*;

public class Main {
    // Put ", " before every value except the first one, so nothing comes after the last.
    static String joinWithCommas(int[] values) {
        StringBuilder r = new StringBuilder();
        for (int i = 0; i < values.length; i++) {
            if (i > 0) r.append(", ");
            r.append(values[i]);  // viz: add
        }
        return r.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] values = new int[n];
        for (int i = 0; i < n; i++) values[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        String answer = joinWithCommas(values);
        out.append(answer).append('\n');  // viz: print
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
