import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = in.next();
        // key = the letters of the word in sorted order: 2 words are anagrams exactly when their keys are equal
        HashMap<String, List<String>> shelves = new HashMap<>();
        for (String w : words) {
            char[] c = w.toCharArray();
            Arrays.sort(c);
            String key = new String(c);
            shelves.computeIfAbsent(key, k -> new ArrayList<>()).add(w);  // viz: key
        }
        List<List<String>> groups = new ArrayList<>(shelves.values());
        for (List<String> g : groups) Collections.sort(g);   // inside a shelf: sorted, repeats kept
        groups.sort((a, b) -> a.get(0).compareTo(b.get(0)));  // shelves ordered by their first (smallest) word
        StringBuilder out = new StringBuilder();
        out.append(groups.size()).append('\n');
        for (List<String> g : groups) {
            out.append(String.join(" ", g)).append('\n');  // viz: shelf
        }
        System.out.print(out);
    }
}

// Reads input fast. You only call in.nextInt() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
