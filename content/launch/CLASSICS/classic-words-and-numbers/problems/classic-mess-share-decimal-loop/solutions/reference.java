import java.io.*;
import java.util.*;

public class Main {
    // Return a / b as a decimal string, the repeating part in brackets. b is not 0.
    static String toDecimal(long a, long b) {
        String sign = (a != 0 && (a < 0) != (b < 0)) ? "-" : "";
        a = Math.abs(a);
        b = Math.abs(b);
        String head = sign + (a / b);
        long rest = a % b;
        if (rest == 0) return head;
        int[] seen = new int[(int) b];
        java.util.Arrays.fill(seen, -1);
        StringBuilder digits = new StringBuilder();
        while (rest != 0 && seen[(int) rest] < 0) {
            seen[(int) rest] = digits.length();
            rest *= 10;
            digits.append(rest / b);  // viz: digit
            rest %= b;
        }
        if (rest != 0) {
            digits.insert(seen[(int) rest], '(');
            digits.append(')');
        }
        return head + "." + digits;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long a = in.nextLong();
        long b = in.nextLong();
        System.out.println(toDecimal(a, b));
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
