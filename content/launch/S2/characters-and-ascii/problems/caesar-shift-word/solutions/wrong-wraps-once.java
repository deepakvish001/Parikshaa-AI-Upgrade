import java.io.*;
import java.util.*;

public class Main {
    // Wrong: no % 26. It subtracts 26 only once when the position passes 'z',
    // so for k = 26 or more the position stays far past 25 and the characters are not letters.
    static String shiftWord(String s, int k) {
        StringBuilder res = new StringBuilder();
        for (int i = 0; i < s.length(); i++) {
            int pos = s.charAt(i) - 'a' + k;
            if (pos >= 26) pos -= 26;
            res.append((char) ('a' + pos));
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
