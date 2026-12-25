import java.io.*;
import java.util.*;

public class Main {
    // Return every word replaced by the shortest code it begins with.
    static String[] shortenWords(String[] codes, String[] words) {
        int[][] child = new int[100005][26];
        boolean[] isEnd = new boolean[100005];
        int used = 1;
        for (String code : codes) {
            int node = 0;
            for (int i = 0; i < code.length(); i++) {
                int c = code.charAt(i) - 'a';
                if (child[node][c] == 0) child[node][c] = used++;
                node = child[node][c];
            }
            isEnd[node] = true;
        }
        String[] out = new String[words.length];
        for (int w = 0; w < words.length; w++) {
            String word = words[w];
            int node = 0;
            int cut = word.length();
            for (int i = 0; i < word.length(); i++) {
                node = child[node][word.charAt(i) - 'a'];
                if (node == 0) break;
                if (isEnd[node]) {
                    cut = i + 1;
                    break;
                }
            }
            out[w] = word.substring(0, cut);  // viz: word
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        String[] codes = new String[m];
        for (int i = 0; i < m; i++) codes[i] = in.next();
        int n = in.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = in.next();
        System.out.println(String.join(" ", shortenWords(codes, words)));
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
