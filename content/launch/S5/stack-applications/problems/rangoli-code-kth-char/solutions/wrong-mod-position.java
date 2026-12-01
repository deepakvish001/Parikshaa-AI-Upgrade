// WRONG: moves into one copy with p % len instead of (p - 1) % len + 1. When p is a multiple of the copy
// length (the last character of a copy), p becomes 0; the walk never meets p == 1 and runs off the end.
import java.io.*;
import java.util.*;

public class Main {
    // Lengths are capped at CAP: any length >= CAP is stored as CAP. Every p is at most 10^18 < CAP,
    // so a capped length is still "longer than p", and that is all the search needs to know.
    static final long CAP = 2000000000000000000L;

    // k * len, capped. k <= 999, so test before multiplying to avoid overflow.
    static long capMul(long k, long len) {
        if (len > CAP / k) return CAP;
        return Math.min(CAP, k * len);
    }

    static int[] match;
    static long[] body;

    // One pass with an explicit stack on arrays: match[i] = index of the ']' closing the '[' at i,
    // body[i] = decoded length inside it. Returns the decoded length of the whole code.
    static long blockLengths(String s) {
        int n = s.length();
        match = new int[n];
        body = new long[n];
        int[] stOpen = new int[n];
        long[] stBefore = new long[n], stMult = new long[n];
        int top = 0;
        long cur = 0, k = 0;
        for (int i = 0; i < n; i++) {
            char c = s.charAt(i);
            if (Character.isDigit(c)) {
                k = k * 10 + (c - '0');
            } else if (c == '[') {
                stOpen[top] = i; stBefore[top] = cur; stMult[top] = k; top++;
                cur = 0;
                k = 0;
            } else if (c == ']') {
                top--;
                int o = stOpen[top];
                match[o] = i;
                body[o] = cur;
                cur = Math.min(CAP, stBefore[top] + capMul(stMult[top], cur));
            } else {
                cur = Math.min(CAP, cur + 1);
            }
        }
        return cur;
    }

    static char kthChar(String s, long p) {
        long total = blockLengths(s);
        if (p > total) return '-';
        int i = 0;
        while (true) {
            char c = s.charAt(i);
            if (Character.isLetter(c)) {
                if (p == 1) return c;
                p--;
                i++;
                continue;
            }
            long k = 0;
            while (Character.isDigit(s.charAt(i))) k = k * 10 + (s.charAt(i++) - '0');
            int o = i;  // s.charAt(o) == '['
            long size = capMul(k, body[o]);
            if (p <= size) {
                // The answer is inside this block. Every copy is the same, so go into one copy.
                p = p % body[o];  // BUG: a p that is a multiple of the body length becomes 0, not body[o]
                i = o + 1;
            } else {
                p -= size;
                i = match[o] + 1;
            }
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String s = in.next();
            long p = in.nextLong();
            out.append(kthChar(s, p)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads tokens fast. You only call in.nextInt() / in.nextLong() / in.next().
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
