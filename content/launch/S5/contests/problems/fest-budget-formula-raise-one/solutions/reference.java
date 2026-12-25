import java.io.*;
import java.util.*;

public class Main {
    static int[] kind, left, right, nodes;
    static long[] val;
    static char[] ops;
    static int size = 0, depth = 0, top = 0;

    static void node(int k, long v, int a, int b) {
        kind[size] = k;
        val[size] = v;
        left[size] = a;
        right[size] = b;
        nodes[depth++] = size++;
    }

    static void apply() {
        int k = ops[--top] == '+' ? 1 : 2;
        int b = nodes[--depth];
        int a = nodes[--depth];
        node(k, k == 1 ? val[a] + val[b] : val[a] * val[b], a, b);
    }

    // Return {largest increase, position of that number counted from 1}.
    static long[] bestRaise(String s) {
        int n = s.length();
        kind = new int[n];
        left = new int[n];
        right = new int[n];
        nodes = new int[n];
        val = new long[n];
        ops = new char[n];
        long number = 0;
        for (int i = 0; i < n; i++) {
            char c = s.charAt(i);
            if (c >= '0' && c <= '9') {
                number = number * 10 + (c - '0');
                if (i + 1 == n || !Character.isDigit(s.charAt(i + 1))) {
                    node(0, number, 0, 0);
                    number = 0;
                }
            } else if (c == '(') {
                ops[top++] = c;
            } else if (c == ')') {
                while (ops[top - 1] != '(') apply();
                top--;
            } else {
                while (top > 0 && ops[top - 1] != '(' && (ops[top - 1] == '*' || c == '+')) apply();
                ops[top++] = c;
            }
        }
        while (top > 0) apply();
        long[] mult = new long[size];
        mult[size - 1] = 1;
        for (int v = size - 1; v >= 0; v--) {
            int a = left[v], b = right[v];
            if (kind[v] == 1) {
                mult[a] = mult[b] = mult[v];  // viz: plus
            } else if (kind[v] == 2) {
                mult[a] = mult[v] * val[b]; mult[b] = mult[v] * val[a];  // viz: times
            }
        }
        long best = 0;
        int at = 0, seen = 0;
        for (int v = 0; v < size; v++) {
            if (kind[v] != 0) continue;
            seen++;
            if (mult[v] > best) {
                best = mult[v];
                at = seen;
            }
        }
        return new long[] {best, at};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long[] a = bestRaise(in.next());
        System.out.println(a[0] + " " + a[1]);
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
