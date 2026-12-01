import java.io.*;
import java.util.*;

// Mistake: builds the 26-count key by gluing the counts together with no separator. Then
// a = 1, b = 11 gives "111000..." and a = 11, b = 1 gives "111000..." too: different words,
// the same key.
public class Main {
    static String keyOf(String w) {
        int[] counts = new int[26];
        for (int i = 0; i < w.length(); i++) counts[w.charAt(i) - 'a']++;
        StringBuilder sb = new StringBuilder();
        for (int c : counts) sb.append(c);
        return sb.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        HashMap<String, Integer> seen = new HashMap<>();
        for (int i = 0; i < n; i++) seen.merge(keyOf(in.next()), 1, Integer::sum);
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) out.append(seen.getOrDefault(keyOf(in.next()), 0)).append('\n');
        System.out.print(out);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
