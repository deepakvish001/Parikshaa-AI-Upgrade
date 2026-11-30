import java.io.*;
import java.util.*;

public class Main {
    // k copies of w, with '-' before every copy except the first.
    static String repeatPattern(String w, int k) {
        StringBuilder r = new StringBuilder();
        for (int j = 0; j < k; j++) {
            if (j > 0) r.append('-');
            r.append(w);  // viz: copy
        }
        return r.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String w = in.next();
            int k = in.nextInt();
            String answer = repeatPattern(w, k);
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
