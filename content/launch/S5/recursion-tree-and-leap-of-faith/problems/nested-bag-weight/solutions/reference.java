import java.io.*;
import java.util.*;

public class Main {
    // The position in the current line; parseBag moves it forward.
    static int pos;

    // Reads the bag that starts at s[pos] (an opening bracket) and returns its total pay.
    // The pay can reach about 1.7 * 10^11, so it is long. The depth is at most 2000 frames,
    // well inside Java's default stack.
    static long parseBag(String s, int depth) {
        // s[pos] is the "(" that opens this bag: skip it.
        pos++;
        // Read the whole weight, digit by digit (it can have up to 4 digits).
        long weight = 0;
        while (Character.isDigit(s.charAt(pos))) {
            weight = weight * 10 + (s.charAt(pos) - '0');
            pos++;
        }
        long pay = weight * depth;  // viz: own
        // Leap of faith: parseBag reads one whole inner bag and returns its pay.
        while (s.charAt(pos) == '(') {
            long inner = parseBag(s, depth + 1);
            pay += inner;  // viz: inner
        }
        // s[pos] is the ")" that closes this bag: skip it.
        pos++;
        return pay;  // viz: close
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String s = in.next();
            pos = 0;
            out.append(parseBag(s, 1)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers and words fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
