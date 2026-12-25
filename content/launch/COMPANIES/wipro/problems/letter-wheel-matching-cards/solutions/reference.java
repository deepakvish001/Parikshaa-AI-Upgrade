import java.io.*;
import java.util.*;

public class Main {
    // Return the number of pairs i < j of matching cards.
    static long matchingPairs(String[] words) {
        HashMap<String, Integer> seen = new HashMap<>();
        long pairs = 0;
        int[] counts = new int[26];
        for (String word : words) {
            Arrays.fill(counts, 0);
            for (int i = 0; i < word.length(); i++) counts[word.charAt(i) - 'a']++;
            int best = 0;
            for (int s = 1; s < 26; s++) {
                for (int t = 0; t < 26; t++) {
                    int a = counts[(s + t) % 26], b = counts[(best + t) % 26];
                    if (a != b) {
                        if (a > b) best = s;
                        break;
                    }
                }
            }
            StringBuilder text = new StringBuilder();
            for (int t = 0; t < 26; t++) text.append(counts[(best + t) % 26]).append(',');
            String key = text.toString();
            int before = seen.getOrDefault(key, 0);
            pairs += before;  // viz: card
            seen.put(key, before + 1);
        }
        return pairs;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = in.next();
        System.out.println(matchingPairs(words));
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
