import java.io.*;
import java.util.*;

public class Main {
    // Return, for each word, the number of its circles that are left.
    static int[] seenStamps(String s, String[] words) {
        int cap = 1;
        for (String w : words) cap += w.length();
        int[][] go = new int[cap][26];
        int[] own = new int[cap];
        Arrays.fill(own, -1);
        int count = 1;
        for (int k = 0; k < words.length; k++) {
            int v = 0;
            for (int i = 0; i < words[k].length(); i++) {
                int c = words[k].charAt(i) - 'a';
                if (go[v][c] == 0) go[v][c] = count++;
                v = go[v][c];
            }
            own[v] = k;
        }
        int[] fail = new int[count];
        int[] order = new int[count];
        int tail = 0;
        for (int c = 0; c < 26; c++)
            if (go[0][c] != 0) order[tail++] = go[0][c];
        for (int h = 0; h < tail; h++) {
            int v = order[h];
            if (own[v] < 0) own[v] = own[fail[v]];
            for (int c = 0; c < 26; c++) {
                int u = go[v][c];
                if (u != 0) {
                    fail[u] = go[fail[v]][c];
                    order[tail++] = u;
                } else {
                    go[v][c] = go[fail[v]][c];
                }
            }
        }
        int m = s.length(), state = 0;
        int[] found = new int[m];
        for (int i = 0; i < m; i++) {
            state = go[state][s.charAt(i) - 'a'];
            found[i] = own[state];
        }
        int[] result = new int[words.length];
        int left = m;
        for (int i = m - 1; i >= 0; i--) {
            int k = found[i];  // viz: look
            if (k >= 0 && i - words[k].length() + 1 < left) {
                left = i - words[k].length() + 1;
                result[k]++;
            }
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        int n = in.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = in.next();
        StringBuilder out = new StringBuilder();
        for (int x : seenStamps(s, words)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
