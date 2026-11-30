import java.io.*;
import java.util.*;

public class Main {
    // Every letter moves k places forward; after 'z' we start again at 'a'.
    static String shiftWord(String s, int k) {
        int shift = k % 26;
        StringBuilder res = new StringBuilder();
        for (int i = 0; i < s.length(); i++) {
            int pos = s.charAt(i) - 'a';
            int newPos = (pos + shift) % 26;
            res.append((char) ('a' + newPos));  // viz: shift
        }
        return res.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        int k = in.nextInt();
        System.out.println(shiftWord(s, k));
    }
}

// Reads words and numbers fast. You only call in.next(), in.nextInt() or in.nextLong().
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
