import java.io.*;
import java.util.*;

public class Main {
    // Return the words that are made of two or more other words of the list.
    static List<String> joinedNames(String[] words) {
        int total = 1;
        for (String w : words) total += w.length();
        int[] child = new int[total * 26];
        boolean[] ends = new boolean[total];
        int used = 1;
        for (String word : words) {
            int node = 0;
            for (int i = 0; i < word.length(); i++) {
                int key = node * 26 + word.charAt(i) - 'a';
                if (child[key] == 0) child[key] = used++;
                node = child[key];
            }
            ends[node] = true;
        }
        List<String> answer = new ArrayList<>();
        for (String word : words) {
            int len = word.length();
            boolean[] good = new boolean[len + 1];
            good[len] = true;
            for (int start = len - 1; start >= 0; start--) {
                int node = 0;
                for (int end = start + 1; end <= len; end++) {
                    node = child[node * 26 + word.charAt(end - 1) - 'a'];
                    if (node == 0) break;
                    if (ends[node] && good[end] && end - start < len) {
                        good[start] = true;
                        break;
                    }
                }
            }
            boolean joined = good[0];  // viz: word
            if (joined) answer.add(word);
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = in.next();
        List<String> found = joinedNames(words);
        StringBuilder out = new StringBuilder();
        out.append(found.size()).append('\n');
        for (String w : found) out.append(w).append('\n');
        System.out.print(out);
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
