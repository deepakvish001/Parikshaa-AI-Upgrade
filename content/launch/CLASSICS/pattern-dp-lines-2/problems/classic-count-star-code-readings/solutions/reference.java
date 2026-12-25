import java.io.*;
import java.util.*;

public class Main {
    static long singles(char ch) {
        if (ch == '*') return 9;
        return ch == '0' ? 0 : 1;
    }

    static long doubles(char first, char second) {
        if (first == '*') {
            if (second == '*') return 15;
            return second <= '6' ? 2 : 1;
        }
        if (first == '1') return second == '*' ? 9 : 1;
        if (first == '2') {
            if (second == '*') return 6;
            return second <= '6' ? 1 : 0;
        }
        return 0;
    }

    static int countReadings(String note) {
        long before = 0, last = 1;
        char previous = '0';
        for (int i = 0; i < note.length(); i++) {
            char ch = note.charAt(i);
            long ways = (singles(ch) * last + doubles(previous, ch) * before) % 1000000007;
            before = last; last = ways; previous = ch;  // viz: char
        }
        return (int) last;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(countReadings(in.next()));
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
