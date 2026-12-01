import java.io.*;
import java.util.*;

public class Main {
    // Levels: + - lowest, then * /, then unary minus 'u', then ^ (the strongest). ^ groups right to left.
    static int precOf(char op) {
        if (op == '+' || op == '-') return 1;
        if (op == '*' || op == '/') return 2;
        if (op == 'u') return 3;
        return 4;  // '^'
    }

    static int[] hts = new int[200005];
    static char[] ops = new char[200005];
    static int hTop, oTop;

    static void applyTop() {
        // One operation becomes one counter job: its round is one more than its latest input.
        char op = ops[--oTop];
        int a, b;
        if (op == 'u') {
            a = hts[--hTop];
            b = a;
        } else {
            b = hts[--hTop];
            a = hts[--hTop];
        }
        int h = Math.max(a, b) + 1;
        hts[hTop++] = h;  // viz: reduce
    }

    static int countRounds(String s) {
        hTop = 0;
        oTop = 0;
        boolean expect = true;  // true where an operand must start: at the start, after '(' and after any operator
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c >= 'a' && c <= 'z') {
                hts[hTop++] = 0;
                expect = false;
            } else if (c == '(') {
                ops[oTop++] = c;
            } else if (c == ')') {
                while (ops[oTop - 1] != '(') applyTop();
                oTop--;
                expect = false;
            } else if (c == '-' && expect) {
                // A minus where an operand should start is unary: push it and pop nothing.
                ops[oTop++] = 'u';
            } else {
                int p = precOf(c);
                while (oTop > 0 && ops[oTop - 1] != '(' &&
                       (precOf(ops[oTop - 1]) > p || (precOf(ops[oTop - 1]) == p && c != '^')))
                    applyTop();
                ops[oTop++] = c;
                expect = true;
            }
        }
        while (oTop > 0) applyTop();
        int rounds = hts[hTop - 1];  // viz: done
        return rounds;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            out.append(countRounds(in.next())).append('\n');
        }
        System.out.print(out);
    }
}

// Reads input fast. You only call in.next() / in.nextInt() / in.nextLine().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }

    // The rest of the current line (after the last token read), or the next whole line.
    String nextLine() throws IOException {
        if (st != null && st.hasMoreTokens()) {
            StringBuilder sb = new StringBuilder(st.nextToken());
            while (st.hasMoreTokens()) sb.append(' ').append(st.nextToken());
            return sb.toString();
        }
        st = null;
        return br.readLine();
    }
}
