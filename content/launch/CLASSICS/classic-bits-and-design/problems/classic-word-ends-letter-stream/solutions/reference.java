import java.io.*;
import java.util.*;

public class Main {
    // words are the codes; return a string of 0 and 1, one for each letter of stream.
    static String streamHits(String[] words, String stream) {
        int total = 1;
        for (String word : words) total += word.length();
        int[][] child = new int[total][26];
        boolean[] ends = new boolean[total];
        int used = 1;
        for (String word : words) {
            int node = 0;
            for (int i = word.length() - 1; i >= 0; i--) {
                int c = word.charAt(i) - 'a';
                if (child[node][c] == 0) child[node][c] = used++;
                node = child[node][c];
            }
            ends[node] = true;  // viz: add
        }
        StringBuilder marks = new StringBuilder();
        for (int i = 0; i < stream.length(); i++) {
            int node = 0;
            char hit = '0';
            for (int j = i; j >= 0; j--) {
                node = child[node][stream.charAt(j) - 'a'];
                if (node == 0) break;
                if (ends[node]) { hit = '1'; break; }
            }
            marks.append(hit);  // viz: letter
        }
        return marks.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int w = in.nextInt();
        String[] words = new String[w];
        for (int i = 0; i < w; i++) words[i] = in.next();
        System.out.println(streamHits(words, in.next()));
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
