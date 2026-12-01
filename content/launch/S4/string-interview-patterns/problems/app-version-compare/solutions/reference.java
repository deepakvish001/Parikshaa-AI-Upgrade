import java.io.*;
import java.util.*;

public class Main {
    static int pos;   // index into the version being read

    // The part that starts at pos, without its leading zeros ("" means 0); moves pos past its dot.
    static String nextPart(String v) {
        int j = pos;
        while (j < v.length() && v.charAt(j) != '.') j++;
        int s = pos;
        while (s < j && v.charAt(s) == '0') s++;   // skip the leading zeros
        String part = v.substring(s, j);
        pos = j + 1;
        return part;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String a = in.next(), b = in.next();
            int ia = 0, ib = 0;
            char verdict = '=';
            while (ia < a.length() || ib < b.length()) {
                String x = "", y = "";   // a missing part is 0
                if (ia < a.length()) { pos = ia; x = nextPart(a); ia = pos; }
                if (ib < b.length()) { pos = ib; y = nextPart(b); ib = pos; }
                if (!x.equals(y)) {   // viz: part
                    // more digits means bigger; with equal length, the string order is the number order
                    if (x.length() != y.length()) verdict = x.length() < y.length() ? '<' : '>';
                    else verdict = x.compareTo(y) < 0 ? '<' : '>';
                    break;
                }
            }
            out.append(verdict).append('\n');   // viz: pair
        }
        System.out.print(out);
    }
}

// Reads tokens fast. You only call in.next() / in.nextInt().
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
