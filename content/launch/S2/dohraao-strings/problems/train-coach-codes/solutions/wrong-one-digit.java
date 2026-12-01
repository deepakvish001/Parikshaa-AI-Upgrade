import java.io.*;
import java.util.*;

public class Main {
    static String className(char letter) {
        if (letter == 'S') return "SLEEPER";
        if (letter == 'B') return "AC3";
        if (letter == 'A') return "AC2";
        if (letter == 'H') return "FIRST";
        return "GENERAL";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String code = in.next();
            int start = (code.charAt(0) == 'G') ? 2 : 1;
            // Wrong: reads only the first digit, so S12 becomes coach 1 and B10 becomes coach 1.
            int num = code.length() > start ? code.charAt(start) - '0' : 0;
            out.append(className(code.charAt(0))).append(' ').append(num).append('\n');
        }
        System.out.print(out);
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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
