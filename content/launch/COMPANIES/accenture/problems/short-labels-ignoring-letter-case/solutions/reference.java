import java.io.*;
import java.util.*;

public class Main {
    static String shortLabel(String s) {
        StringBuilder out = new StringBuilder();
        int i = 0, n = s.length();
        while (i < n) {
            char first = s.charAt(i);
            int j = i + 1;
            while (j < n && j - i < 9 && Character.toLowerCase(s.charAt(j)) == Character.toLowerCase(first)) {
                j++;  // viz: grow
            }
            int length = j - i;
            if (length >= 3) out.append(length);
            out.append(first);  // viz: write
            if (length == 2) out.append(first);
            i = j;
        }
        return out.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(shortLabel(in.next()));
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
