import java.io.*;
import java.util.*;

public class Main {
    // Precedence: ^ binds tightest, then * /, then + -. A letter (a leaf) never needs brackets: level 4.
    static int precOf(char c) {
        if (c == '+' || c == '-') return 1;
        if (c == '*' || c == '/') return 2;
        if (c == '^') return 3;
        return 4;
    }

    static String fewestBrackets(String s) {
        int n = s.length();
        int[] left = new int[n], right = new int[n], stk = new int[n];
        boolean[] wrap = new boolean[n];  // wrap[i]: the operand that ends at index i needs brackets
        Arrays.fill(left, -1);
        int top = 0;
        // 1) Rebuild the tree from postfix: every node is the index of its character.
        for (int i = 0; i < n; i++) {
            char c = s.charAt(i);
            if (precOf(c) < 4) {
                int b = stk[--top];  // right operand: pushed last
                int a = stk[--top];
                left[i] = a;
                right[i] = b;
                int p = precOf(c), pa = precOf(s.charAt(a)), pb = precOf(s.charAt(b));
                // Left child: brackets if it is weaker, or equally strong under a right-associative ^.
                boolean needLeft = pa < p || (pa == p && c == '^');
                // Right child: brackets if it is weaker, or equally strong under a left-associative + - * /.
                boolean needRight = pb < p || (pb == p && c != '^');
                wrap[a] = needLeft;
                wrap[b] = needRight;  // viz: link
            }
            stk[top++] = i;
        }
        // 2) In-order walk with an explicit stack (the tree can be 10^5 levels deep).
        //    x >= 0: visit node x;  -1: write ')';  -2 - k: write the operator s[k].
        StringBuilder out = new StringBuilder(3 * n);
        int[] todo = new int[3 * n + 3];
        int tt = 0;
        todo[tt++] = stk[0];
        while (tt > 0) {
            int x = todo[--tt];
            if (x == -1) out.append(')');
            else if (x < -1) out.append(s.charAt(-2 - x));
            else {
                if (wrap[x]) { out.append('('); todo[tt++] = -1; }
                if (left[x] == -1) out.append(s.charAt(x));
                else {
                    todo[tt++] = right[x];
                    todo[tt++] = -2 - x;
                    todo[tt++] = left[x];
                }
            }
        }
        String result = out.toString();  // viz: done
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            out.append(fewestBrackets(in.next())).append('\n');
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
