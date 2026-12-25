import java.io.*;
import java.util.*;

public class Main {
    // Change chars in place and return the new length.
    static int squash(char[] chars) {
        int n = chars.length;
        int write = 0;
        int read = 0;
        while (read < n) {
            int end = read;
            while (end < n && chars[end] == chars[read]) end++;
            int run = end - read;
            chars[write] = chars[read];  // viz: put
            write++;
            if (run > 1) {
                for (char digit : Integer.toString(run).toCharArray()) chars[write++] = digit;
            }
            read = end;
        }
        return write;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        char[] chars = in.next().toCharArray();
        int length = squash(chars);
        System.out.println(length);
        System.out.println(new String(chars, 0, length));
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
