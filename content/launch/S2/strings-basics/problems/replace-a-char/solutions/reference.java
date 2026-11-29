import java.io.*;
import java.util.*;

public class Main {
    // A Java String can never change. Copy it into a char array, change the array,
    // and build a new String from it.
    static String replaceChar(String s, char x, char y) {
        char[] chars = s.toCharArray();
        for (int i = 0; i < chars.length; i++) {
            if (chars[i] == x) {
                chars[i] = y;  // viz: swap
            }
        }
        String result = new String(chars);  // viz: done
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        char x = in.next().charAt(0);
        char y = in.next().charAt(0);
        System.out.println(replaceChar(s, x, y));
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
