import java.io.*;
import java.util.*;

public class Main {
    static String s_;
    static TreeSet<String> found = new TreeSet<>();
    static int[] opens, closes, stop;

    static void build(int i, int depth, int moreOpen, int moreClose, StringBuilder text) {
        int n = s_.length();
        if (moreOpen > opens[i] || moreClose > closes[i] || depth > closes[i] - moreClose) return;
        if (i == n) {
            found.add(text.toString());
            return;
        }
        char ch = s_.charAt(i);
        int before = text.length();
        if (ch != '(' && ch != ')') {
            text.append(ch);
            build(i + 1, depth, moreOpen, moreClose, text);
            text.setLength(before);
            return;
        }
        int j = stop[i], len = j - i;
        int can = ch == '(' ? moreOpen : moreClose;
        for (int gone = 0; gone <= Math.min(len, can); gone++) {
            int keep = len - gone;  // viz: run
            for (int k = 0; k < keep; k++) text.append(ch);
            if (ch == '(') build(j, depth + keep, moreOpen - gone, moreClose, text);
            else if (keep <= depth) build(j, depth - keep, moreOpen, moreClose - gone, text);
            text.setLength(before);
        }
    }
    // Return the sorted list of all different balanced notes with the fewest brackets deleted.
    static List<String> balancedNotes(String s) {
        s_ = s;
        int n = s.length(), dropOpen = 0, dropClose = 0;
        for (int i = 0; i < n; i++) {
            char ch = s.charAt(i);
            if (ch == '(') dropOpen++;
            else if (ch == ')') {
                if (dropOpen > 0) dropOpen--;
                else dropClose++;
            }
        }
        opens = new int[n + 1];
        closes = new int[n + 1];
        stop = new int[n];
        for (int i = n - 1; i >= 0; i--) {
            opens[i] = opens[i + 1] + (s.charAt(i) == '(' ? 1 : 0);
            closes[i] = closes[i + 1] + (s.charAt(i) == ')' ? 1 : 0);
            stop[i] = (i + 1 < n && s.charAt(i + 1) == s.charAt(i)) ? stop[i + 1] : i + 1;
        }
        build(0, 0, dropOpen, dropClose, new StringBuilder());
        return new ArrayList<>(found);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        List<String> answer = balancedNotes(in.next());
        System.out.println(answer.size());
        for (String t : answer) System.out.println(t);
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
