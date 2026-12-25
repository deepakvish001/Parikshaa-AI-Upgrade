import java.io.*;
import java.util.*;

public class Main {
    // words are lowercase strings. Return the length of the longest chain.
    static int longestChain(String[] words) {
        Arrays.sort(words, (a, b) -> a.length() - b.length());
        HashMap<String, Integer> best = new HashMap<>();
        int answer = 0;
        for (String word : words) {
            int length = 1;
            for (int cut = 0; cut < word.length(); cut++) {
                String shorter = word.substring(0, cut) + word.substring(cut + 1);
                length = Math.max(length, best.getOrDefault(shorter, 0) + 1);  // viz: cut
            }
            best.put(word, length);
            answer = Math.max(answer, length);
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = in.next();
        System.out.println(longestChain(words));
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
