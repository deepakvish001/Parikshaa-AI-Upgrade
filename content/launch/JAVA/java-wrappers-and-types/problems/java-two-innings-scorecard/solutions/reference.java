import java.io.*;
import java.util.*;

public class Main {
    static String compare(Integer a, Integer b) {
        if (a == null && b == null) return "NONE";
        if (a == null || b == null) return "ONE";
        if (a.equals(b)) return "SAME";
        return b > a ? "UP" : "DOWN";
    }

    static int total(Integer a, Integer b) {
        return (a == null ? 0 : a) + (b == null ? 0 : b);
    }

    static Integer read(String s) {
        if (s.equals("-")) return null;
        return Integer.valueOf(Integer.parseInt(s));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            Integer a = read(in.next());
            Integer b = read(in.next());
            out.append(compare(a, b)).append(' ').append(total(a, b)).append('\n');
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
