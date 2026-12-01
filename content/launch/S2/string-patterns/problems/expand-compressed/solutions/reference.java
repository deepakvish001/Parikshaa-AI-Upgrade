import java.io.*;
import java.util.*;

public class Main {
    // i is the index of a letter. j walks over the digits after it and builds the number,
    // one digit at a time: num = num * 10 + digit. Then the letter is added num times,
    // and the next pair starts at j, where the digits ended.
    static String expandWord(String s) {
        StringBuilder r = new StringBuilder();
        int n = s.length();
        int i = 0;
        while (i < n) {
            char ch = s.charAt(i);
            int j = i + 1;
            int num = 0;
            while (j < n && s.charAt(j) >= '0' && s.charAt(j) <= '9') {
                num = num * 10 + (s.charAt(j) - '0');
                j++;
            }
            for (int k = 0; k < num; k++) r.append(ch);  // viz: pair
            i = j;
        }
        return r.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String s = in.next();
            String answer = expandWord(s);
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
