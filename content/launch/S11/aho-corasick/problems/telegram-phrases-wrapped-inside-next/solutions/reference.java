import java.io.*;
import java.util.*;

public class Main {
    static long bestBundle(String[] words, int[] fee) {
        int cap = 1;
        for (String word : words) cap += word.length();
        int[] go = new int[26 * cap];
        int[] price = new int[cap];
        int[] parent = new int[cap];
        int size = 1;
        for (int i = 0; i < words.length; i++) {
            int u = 0;
            for (int j = 0; j < words[i].length(); j++) {
                int slot = 26 * u + words[i].charAt(j) - 'a';
                if (go[slot] == 0) {
                    parent[size] = u;
                    go[slot] = size++;
                }
                u = go[slot];
            }
            price[u] = fee[i];
        }
        int[] fail = new int[size];
        int[] order = new int[size];
        long[] ending = new long[size];
        long[] inside = new long[size];
        long answer = 0;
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
            if (u == 0) continue;
            int p = parent[u], f = fail[u];
            inside[u] = Math.max(inside[p], ending[f]);
            long total = price[u] != 0 ? price[u] + inside[p] : 0;  // viz: node
            ending[u] = Math.max(total, ending[f]);
            answer = Math.max(answer, total);
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        String[] words = new String[m];
        int[] fee = new int[m];
        for (int i = 0; i < m; i++) {
            words[i] = in.next();
            fee[i] = in.nextInt();
        }
        System.out.println(bestBundle(words, fee));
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
