import java.io.*;
import java.util.*;

public class Main {
    static String s_;
    static HashSet<String> known = new HashSet<>();
    static boolean[] ends;
    static StringBuilder line = new StringBuilder();
    static List<String> out = new ArrayList<>();

    static void cut(int i) {
        int n = s_.length();
        if (i == n) {
            out.add(line.toString());
            return;
        }
        for (int j = i + 1; j <= Math.min(n, i + 10); j++) {
            String word = s_.substring(i, j);
            if (ends[j] && known.contains(word)) {
                int before = line.length();
                if (before > 0) line.append(' ');
                line.append(word);  // viz: take
                cut(j);
                line.setLength(before);
            }
        }
    }
    // Return all sentences that s can be cut into, in dictionary order.
    static List<String> allSentences(String s, String[] words) {
        s_ = s;
        known.addAll(Arrays.asList(words));
        int n = s.length();
        ends = new boolean[n + 1];
        ends[n] = true;
        for (int i = n - 1; i >= 0; i--)
            for (int j = i + 1; j <= Math.min(n, i + 10); j++)
                if (ends[j] && known.contains(s.substring(i, j))) ends[i] = true;
        if (ends[0]) cut(0);
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        String[] words = new String[in.nextInt()];
        for (int i = 0; i < words.length; i++) words[i] = in.next();
        List<String> answer = allSentences(s, words);
        StringBuilder text = new StringBuilder();
        text.append(answer.size()).append('\n');
        for (String t : answer) text.append(t).append('\n');
        System.out.print(text);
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
