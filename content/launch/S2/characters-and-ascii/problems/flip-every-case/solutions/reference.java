import java.io.*;
import java.util.*;

public class Main {
    // Check the group first. Only letters change; everything else comes back as it is.
    static char flipLetter(char c) {
        if (c >= 'a' && c <= 'z') return (char) (c - 'a' + 'A');
        if (c >= 'A' && c <= 'Z') return (char) (c - 'A' + 'a');
        return c;
    }

    static String flipLine(String s) {
        StringBuilder res = new StringBuilder();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            char d = flipLetter(c);
            res.append(d);  // viz: flip
        }
        return res.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.nextLine();
        System.out.println(flipLine(s));
    }
}

// Reads input fast. Here you only call in.nextLine() (the whole line, spaces included).
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    String nextLine() throws IOException { return br.readLine(); }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
