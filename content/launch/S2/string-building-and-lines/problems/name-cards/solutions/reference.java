import java.io.*;
import java.util.*;

public class Main {
    // Every letter as a capital.
    static String upperWord(String s) {
        return s.toUpperCase();
    }

    // The first letter as a capital, every other letter small.
    static String titleWord(String s) {
        return s.substring(0, 1).toUpperCase() + s.substring(1).toLowerCase();
    }

    static String makeCard(String line) {
        StringTokenizer st = new StringTokenizer(line);
        String first = st.nextToken(), last = st.nextToken(), city = st.nextToken();  // viz: split
        String card = upperWord(last) + ", " + titleWord(first) + " (" + city + ")";  // viz: card
        return card;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = Integer.parseInt(in.nextLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < n; k++) {
            String line = in.nextLine();
            String answer = makeCard(line);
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
