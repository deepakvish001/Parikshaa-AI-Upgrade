import java.io.*;
import java.util.*;

public class Main {
    static String compare(String a, String b) {
        if (a.intern() == b.intern()) return "SAME";
        if (a.equals(b)) return "EQUAL";
        if (a.equalsIgnoreCase(b)) return "CASE";
        return "DIFF";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String way = in.next();
            String a = new String(in.next());
            String b;
            if (way.equals("share")) {
                b = a;
            } else if (way.equals("copy")) {
                b = new String(a);
            } else {
                b = new String(in.next());
                if (way.equals("pool")) {
                    a = a.intern();
                    b = b.intern();
                }
            }
            out.append(compare(a, b)).append('\n');
        }
        System.out.print(out);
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
