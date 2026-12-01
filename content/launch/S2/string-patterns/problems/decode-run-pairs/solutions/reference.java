import java.io.*;
import java.util.*;

public class Main {
    // Walk the pairs without ever writing the long word. For each pair read the letter and
    // its number (j moves over the digits: num = num * 10 + digit). If k <= num, the k-th letter
    // is inside this pair. Otherwise these num letters come before it: k -= num, next pair.
    // Numbers go up to 10^9 and k up to 10^14, so k and num are long.
    static char kthChar(String s, long k) {
        int n = s.length();
        int i = 0;
        while (i < n) {
            char ch = s.charAt(i);
            int j = i + 1;
            long num = 0;
            while (j < n && s.charAt(j) >= '0' && s.charAt(j) <= '9') {
                num = num * 10 + (s.charAt(j) - '0');
                j++;
            }
            if (k <= num) {  // viz: pair
                return ch;
            }
            k -= num;
            i = j;
        }
        return '?';
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String s = in.next();
            long k = in.nextLong();
            char answer = kthChar(s, k);
            out.append(answer).append('\n');  // viz: print
        }
        System.out.print(out);
    }
}

// Reads input fast. Here you only call in.next() (the next word) and in.nextInt() / in.nextLong().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    String nextLine() throws IOException {
        st = null;
        return br.readLine();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
