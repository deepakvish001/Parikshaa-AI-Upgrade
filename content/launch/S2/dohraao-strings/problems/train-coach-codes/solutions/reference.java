import java.io.*;
import java.util.*;

public class Main {
    // One letter names the class. G only ever starts GN.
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
            // GN has two letters, every other class has one. The digits after it, if any, are the number.
            int start = (code.charAt(0) == 'G') ? 2 : 1;
            String cls = className(code.charAt(0));
            int num = 0;
            for (int i = start; i < code.length(); i++) num = num * 10 + (code.charAt(i) - '0');
            out.append(cls).append(' ').append(num).append('\n');  // viz: code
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
