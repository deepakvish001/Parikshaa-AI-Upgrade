import java.io.*;
import java.util.*;

public class Main {
    static long countWarnings(int n, int[] parent, String letter, String[] words) {
        int size = 1;
        for (String w : words) size += w.length();
        int[][] children = new int[size][26];
        int[] ends = new int[size];
        int used = 1;
        for (String word : words) {
            int node = 0;
            for (int i = word.length() - 1; i >= 0; i--) {
                int ch = word.charAt(i) - 'a';
                if (children[node][ch] == 0) children[node][ch] = used++;
                node = children[node][ch];
            }
            ends[node] = 1;
        }
        long total = 0;
        for (int hut = 2; hut <= n; hut++) {
            int node = 0, at = hut;
            while (at > 1 && children[node][letter.charAt(at) - 'a'] != 0) {
                node = children[node][letter.charAt(at) - 'a'];
                total += ends[node];  // viz: climb
                at = parent[at];
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] parent = new int[n + 1];
        String letter = "  ";
        if (n > 1) {
            for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
            letter += in.next();
        }
        String[] words = new String[m];
        for (int i = 0; i < m; i++) words[i] = in.next();
        System.out.println(countWarnings(n, parent, letter, words));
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
