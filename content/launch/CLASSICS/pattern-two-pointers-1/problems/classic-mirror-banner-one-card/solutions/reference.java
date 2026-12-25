import java.io.*;
import java.util.*;

public class Main {
    static boolean mirrorPart(String s, int a, int b) {
        while (a < b) {
            if (s.charAt(a) != s.charAt(b)) return false;
            a++;
            b--;
        }
        return true;
    }

    static int cardToRemove(String s) {
        int i = 0, j = s.length() - 1;
        while (i < j && s.charAt(i) == s.charAt(j)) {
            i++; j--;  // viz: match
        }
        if (i >= j) return 0;
        if (mirrorPart(s, i + 1, j)) return i + 1;
        if (mirrorPart(s, i, j - 1)) return j + 1;
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(cardToRemove(in.next()));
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
