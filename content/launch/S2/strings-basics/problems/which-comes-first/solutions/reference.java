import java.io.*;
import java.util.*;

public class Main {
    // compareTo works in dictionary order by character codes, so 'Z' (90) comes before 'a' (97).
    // It is negative if a comes first, 0 if equal, positive if b comes first.
    static String firstInOrder(String a, String b) {
        int c = a.compareTo(b);
        if (c < 0) return a;
        if (c > 0) return b;
        return "EQUAL";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String a = in.next();
            String b = in.next();
            String answer = firstInOrder(a, b);  // viz: pick
            out.append(answer).append('\n');  // viz: print
        }
        System.out.print(out);
    }
}

// Reads input fast. You only call in.nextInt() / in.next().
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
