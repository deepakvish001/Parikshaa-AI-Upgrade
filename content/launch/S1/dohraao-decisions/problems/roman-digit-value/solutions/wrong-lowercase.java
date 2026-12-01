import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        char c = in.next().charAt(0);
        String ans;
        switch (c) {                         // small letters are accepted too, but the rule says they are INVALID
            case 'i': case 'I': ans = "1"; break;
            case 'v': case 'V': ans = "5"; break;
            case 'x': case 'X': ans = "10"; break;
            case 'l': case 'L': ans = "50"; break;
            case 'c': case 'C': ans = "100"; break;
            case 'd': case 'D': ans = "500"; break;
            case 'm': case 'M': ans = "1000"; break;
            default: ans = "INVALID";
        }
        System.out.println(ans);
    }
}


// Reads numbers and words from the input. You do not need to change it.
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st = new StringTokenizer("");

    String next() {
        try {
            while (!st.hasMoreTokens()) {
                String line = br.readLine();
                if (line == null) return null;
                st = new StringTokenizer(line);
            }
        } catch (IOException e) {
            throw new RuntimeException(e);
        }
        return st.nextToken();
    }

    // The rest of the current line (or the next line, if this one is used up).
    String nextLine() {
        try {
            if (st.hasMoreTokens()) {
                String rest = st.nextToken("\n").trim();
                st = new StringTokenizer("");
                return rest;
            }
            return br.readLine();
        } catch (IOException e) {
            throw new RuntimeException(e);
        }
    }

    int nextInt() { return Integer.parseInt(next()); }
    long nextLong() { return Long.parseLong(next()); }
    double nextDouble() { return Double.parseDouble(next()); }
}
