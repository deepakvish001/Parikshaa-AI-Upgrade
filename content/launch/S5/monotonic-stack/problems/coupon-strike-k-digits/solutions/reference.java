import java.io.*;
import java.util.*;

public class Main {
    // Strike out exactly k digits of s so that the digits left, read in order, make the
    // smallest number. Leading zeros are dropped; nothing left (or only zeros) is "0".
    static String smallestAfterStrike(String s, int k) {
        char[] st = new char[s.length()];  // the digits we keep; while strikes are left, they never go down
        int top = -1;
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            // A bigger digit before a smaller one: striking the bigger one makes the number smaller.
            while (k > 0 && top >= 0 && st[top] > c) {
                top--;
                k--;  // viz: strike
            }
            st[++top] = c;  // viz: keep
        }
        if (k > 0) {
            // The kept digits never go down, so the biggest ones are at the end: strike the last k.
            top -= k;
        }
        int first = 0;
        while (first <= top && st[first] == '0') first++;
        if (first > top) return "0";
        return new String(st, first, top - first + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String s = in.next();
            int k = in.nextInt();
            out.append(smallestAfterStrike(s, k)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
