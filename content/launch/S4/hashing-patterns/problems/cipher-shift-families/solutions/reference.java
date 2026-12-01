import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        HashMap<String, Integer> groups = new HashMap<>(2 * n + 1);   // signature -> how many words
        for (int i = 0; i < n; i++) {
            String w = in.next();
            // shift every letter back by the first letter, so the word starts with 'a'
            char[] key = new char[w.length()];
            for (int j = 0; j < key.length; j++) key[j] = (char) ('a' + ((w.charAt(j) - w.charAt(0)) % 26 + 26) % 26);
            groups.merge(new String(key), 1, Integer::sum);   // viz: word
        }
        int largest = 0;
        for (int c : groups.values()) largest = Math.max(largest, c);
        System.out.println(groups.size() + " " + largest);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
