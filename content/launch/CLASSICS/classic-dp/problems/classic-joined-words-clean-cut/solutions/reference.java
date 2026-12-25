import java.io.*;
import java.util.*;

public class Main {
    // Return true if text can be cut into words of the list.
    static boolean canSplit(String text, String[] words) {
        java.util.HashSet<String> known = new java.util.HashSet<>(java.util.Arrays.asList(words));
        int n = text.length();
        boolean[] ok = new boolean[n + 1];
        ok[0] = true;
        for (int end = 1; end <= n; end++) {
            for (int len = 1; len <= end && len <= 20; len++) {
                if (ok[end - len] && known.contains(text.substring(end - len, end))) {
                    ok[end] = true;  // viz: cut
                    break;
                }
            }
        }
        return ok[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String text = in.next();
        String[] words = new String[in.nextInt()];
        for (int i = 0; i < words.length; i++) words[i] = in.next();
        System.out.println(canSplit(text, words) ? "yes" : "no");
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
