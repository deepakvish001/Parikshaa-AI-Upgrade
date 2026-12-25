import java.io.*;
import java.util.*;

public class Main {
    static String longestName(String s, String[] words) {
        String best = "";
        char[] strip = s.toCharArray();
        for (String w : words) {
            int j = 0;
            for (char ch : strip)
                if (j < w.length() && w.charAt(j) == ch) j++;
            if (j == w.length() && (w.length() > best.length() || (w.length() == best.length() && w.compareTo(best) < 0))) best = w;  // viz: judge
        }
        return best.isEmpty() ? "-" : best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        int k = in.nextInt();
        String[] words = new String[k];
        for (int i = 0; i < k; i++) words[i] = in.next();
        System.out.println(longestName(s, words));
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
