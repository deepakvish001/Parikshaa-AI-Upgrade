import java.io.*;
import java.util.*;

public class Main {
    // The key of a word: its 26 letter counts. Arrays.toString writes "[1, 11, 0, ...]", with
    // separators, so different counts never give the same key.
    static String keyOf(String w) {
        int[] counts = new int[26];
        for (int i = 0; i < w.length(); i++) counts[w.charAt(i) - 'a']++;
        return Arrays.toString(counts);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        // seen[key] = how many wall words have that key (repeats count every time).
        HashMap<String, Integer> seen = new HashMap<>();
        for (int i = 0; i < n; i++) {
            String key = keyOf(in.next());
            seen.merge(key, 1, Integer::sum);  // viz: add
        }
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            String call = in.next();
            int ans = seen.getOrDefault(keyOf(call), 0);  // viz: answer
            out.append(ans).append('\n');
        }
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

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
