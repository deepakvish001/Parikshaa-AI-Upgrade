import java.io.*;
import java.util.*;

public class Main {
    static char[] pick(char[] roll, int length) {
        int drop = roll.length - length, top = 0;
        char[] stack = new char[roll.length];
        for (char digit : roll) {
            while (drop > 0 && top > 0 && stack[top - 1] < digit) {
                top--;
                drop--;
            }
            stack[top++] = digit;
        }
        return Arrays.copyOf(stack, length);
    }

    static boolean larger(char[] x, int i, char[] y, int j) {
        while (i < x.length && j < y.length && x[i] == y[j]) {
            i++;
            j++;
        }
        if (j == y.length) return i < x.length;
        return i < x.length && x[i] > y[j];
    }

    // a and b are strings of digits. Return the largest code of k digits.
    static String bestCode(String a, String b, int k) {
        String best = "";
        for (int take = Math.max(0, k - b.length()); take <= Math.min(k, a.length()); take++) {
            char[] x = pick(a.toCharArray(), take);
            char[] y = pick(b.toCharArray(), k - take);
            char[] out = new char[k];
            int i = 0, j = 0;
            for (int at = 0; at < k; at++) {
                char digit;
                if (larger(x, i, y, j)) digit = x[i++];
                else digit = y[j++];
                out[at] = digit;  // viz: take
            }
            String code = new String(out);
            if (code.compareTo(best) > 0) best = code;  // viz: split
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        String a = in.next();
        String b = in.next();
        System.out.println(bestCode(a, b, k));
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
