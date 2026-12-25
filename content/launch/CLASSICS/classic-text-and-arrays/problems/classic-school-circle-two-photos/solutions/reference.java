import java.io.*;
import java.util.*;

public class Main {
    // Return true if b is a rotation of a.
    static boolean sameCircle(String a, String b) {
        int n = a.length();
        if (b.length() != n) return false;
        int[] pi = new int[n];
        for (int i = 1, k = 0; i < n; i++) {
            while (k > 0 && b.charAt(i) != b.charAt(k)) k = pi[k - 1];
            if (b.charAt(i) == b.charAt(k)) k++;
            pi[i] = k;
        }
        String text = a + a;
        int matched = 0;
        for (int i = 0; i < text.length(); i++) {
            char ch = text.charAt(i);
            while (matched > 0 && ch != b.charAt(matched)) matched = pi[matched - 1];
            if (ch == b.charAt(matched)) matched++;  // viz: take
            if (matched == n) return true;
        }
        return false;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String a = in.next();
        String b = in.next();
        System.out.println(sameCircle(a, b) ? "YES" : "NO");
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
