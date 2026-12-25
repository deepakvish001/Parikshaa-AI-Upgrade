import java.io.*;
import java.util.*;

public class Main {
    // Return, for each puzzle, the number of words that fit it.
    static int[] countWords(String[] words, String[] puzzles) {
        HashMap<Integer, Integer> seen = new HashMap<>();
        for (String word : words) {
            int mask = 0;
            for (int i = 0; i < word.length(); i++) mask |= 1 << (word.charAt(i) - 'a');
            seen.merge(mask, 1, Integer::sum);  // viz: make
        }
        int[] answer = new int[puzzles.length];
        for (int q = 0; q < puzzles.length; q++) {
            int first = 1 << (puzzles[q].charAt(0) - 'a'), others = 0;
            for (int i = 1; i < 7; i++) others |= 1 << (puzzles[q].charAt(i) - 'a');
            int fit = 0;
            for (int sub = others;; sub = (sub - 1) & others) {
                fit += seen.getOrDefault(sub | first, 0);
                if (sub == 0) break;
            }
            answer[q] = fit;  // viz: ask
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int w = in.nextInt();
        int p = in.nextInt();
        String[] words = new String[w];
        String[] puzzles = new String[p];
        for (int i = 0; i < w; i++) words[i] = in.next();
        for (int i = 0; i < p; i++) puzzles[i] = in.next();
        StringBuilder out = new StringBuilder();
        for (int fit : countWords(words, puzzles)) out.append(out.length() == 0 ? "" : " ").append(fit);
        System.out.println(out);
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
