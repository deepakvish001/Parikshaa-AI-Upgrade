import java.io.*;
import java.util.*;

public class Main {
    // Return the longest string that every word starts with ("" if none).
    static String commonStart(String[] words) {
        String first = words[0];
        int keep = first.length();
        for (int i = 1; i < words.length; i++) {
            String word = words[i];
            int same = 0;
            while (same < keep && same < word.length() && word.charAt(same) == first.charAt(same)) same++;  // viz: match
            keep = same;  // viz: keep
        }
        return first.substring(0, keep);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = in.next();
        String answer = commonStart(words);
        System.out.println(answer.isEmpty() ? "NONE" : answer);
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
