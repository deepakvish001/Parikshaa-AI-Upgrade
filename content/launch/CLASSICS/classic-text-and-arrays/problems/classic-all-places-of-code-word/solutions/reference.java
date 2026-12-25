import java.io.*;
import java.util.*;

public class Main {
    // Return the 1-based start positions of word in tape, left to right.
    static List<Integer> patternStarts(String tape, String word) {
        int m = word.length();
        int[] pi = new int[m];
        for (int i = 1; i < m; i++) {
            int k = pi[i - 1];
            while (k > 0 && word.charAt(i) != word.charAt(k)) k = pi[k - 1];
            if (word.charAt(i) == word.charAt(k)) k++;
            pi[i] = k;
        }
        List<Integer> found = new ArrayList<>();
        int j = 0;
        for (int i = 0; i < tape.length(); i++) {
            while (j > 0 && tape.charAt(i) != word.charAt(j)) j = pi[j - 1];
            if (tape.charAt(i) == word.charAt(j)) j++;
            if (j == m) {
                found.add(i - m + 2);
                j = pi[j - 1];
            }
            int matched = j;  // viz: read
        }
        return found;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String t = in.next();
        String w = in.next();
        List<Integer> found = patternStarts(t, w);
        StringBuilder sb = new StringBuilder();
        sb.append(found.size()).append('\n');
        for (int i = 0; i < found.size(); i++) sb.append(found.get(i)).append(i + 1 < found.size() ? " " : "\n");
        System.out.print(sb);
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
