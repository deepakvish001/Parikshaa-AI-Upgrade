import java.io.*;
import java.util.*;

public class Main {
    // The stars split as evenly as possible; an odd star goes to the right side.
    static String centreLine(String line, int w) {
        int pad = w - line.length();
        int left = pad / 2;
        int right = pad - left;  // viz: pad
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < left; i++) sb.append('*');
        sb.append(line);
        for (int i = 0; i < right; i++) sb.append('*');
        return sb.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int w = in.nextInt();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            String line = in.nextLine();
            String banner = centreLine(line, w);
            out.append(banner).append('\n');  // viz: print
        }
        System.out.print(out);
    }
}

// Reads input fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong()
// for words and numbers, or in.nextLine() for one whole line.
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
