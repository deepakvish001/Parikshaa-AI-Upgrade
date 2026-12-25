import java.io.*;
import java.util.*;

public class Main {
    static long[] screenTime(String keys, String[] words) {
        int cap = 1;
        for (String word : words) cap += word.length();
        int[] go = new int[26 * cap];
        int[] ends = new int[words.length];
        int size = 1;
        for (int i = 0; i < words.length; i++) {
            int u = 0;
            for (int j = 0; j < words[i].length(); j++) {
                int slot = 26 * u + words[i].charAt(j) - 'a';
                if (go[slot] == 0) go[slot] = size++;
                u = go[slot];
            }
            ends[i] = u;
        }
        int[] fail = new int[size];
        int[] order = new int[size];
        int tail = 1;
        for (int at = 0; at < tail; at++) {
            int u = order[at];
            for (int c = 0; c < 26; c++) {
                int v = go[26 * u + c];
                if (v != 0) {
                    fail[v] = u != 0 ? go[26 * fail[u] + c] : 0;
                    order[tail++] = v;
                } else if (u != 0) {
                    go[26 * u + c] = go[26 * fail[u] + c];
                }
            }
        }
        long[] lived = new long[size];
        int n = keys.length();
        int[] board = new int[n + 1];
        int[] born = new int[n + 1];
        int top = 0;
        for (int t = 0; t < n; t++) {
            if (keys.charAt(t) == '<') {
                if (top > 0) {
                    lived[board[top]] += t - born[top];  // viz: erase
                    top--;
                }
            } else {
                board[top + 1] = go[26 * board[top] + keys.charAt(t) - 'a'];
                born[++top] = t;  // viz: type
            }
        }
        for (int i = 1; i <= top; i++) lived[board[i]] += n - born[i];
        for (int i = size - 1; i > 0; i--) lived[fail[order[i]]] += lived[order[i]];
        long[] total = new long[words.length];
        for (int i = 0; i < words.length; i++) total[i] = lived[ends[i]];
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        String keys = in.next();
        String[] words = new String[m];
        for (int i = 0; i < m; i++) words[i] = in.next();
        StringBuilder out = new StringBuilder();
        for (long total : screenTime(keys, words)) out.append(total).append(' ');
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
