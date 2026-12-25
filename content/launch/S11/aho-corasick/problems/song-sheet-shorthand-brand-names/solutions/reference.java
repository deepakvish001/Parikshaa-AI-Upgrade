import java.io.*;
import java.util.*;

public class Main {
    static int countInSong(int[] a, int[] b, String[] words) {
        final int MOD = 1000000007;
        int cap = 1;
        for (String word : words) cap += word.length();
        int[][] go = new int[cap][26];
        int[] own = new int[cap];
        int size = 1;
        for (String word : words) {
            int u = 0;
            for (int j = 0; j < word.length(); j++) {
                int c = word.charAt(j) - 'a';
                if (go[u][c] == 0) go[u][c] = size++;
                u = go[u][c];
            }
            own[u]++;
        }
        int[] fail = new int[size];
        int[] order = new int[size];
        int tail = 1;
        for (int at = 0; at < tail; at++) {
            int u = order[at];
            if (u != 0) own[u] += own[fail[u]];
            for (int c = 0; c < 26; c++) {
                int v = go[u][c];
                if (v != 0) {
                    fail[v] = u != 0 ? go[fail[u]][c] : 0;
                    order[tail++] = v;
                } else if (u != 0) {
                    go[u][c] = go[fail[u]][c];
                }
            }
        }
        int s = a.length - 1;
        int[][] ends = new int[s + 1][size];
        int[][] counts = new int[s + 1][size];
        for (int i = 1; i <= s; i++) {
            for (int x = 0; x < size; x++) {
                if (a[i] == 0) {
                    ends[i][x] = go[x][b[i]];  // viz: letter
                    counts[i][x] = own[ends[i][x]];
                } else {
                    int y = ends[a[i]][x];
                    ends[i][x] = ends[b[i]][y];  // viz: join
                    counts[i][x] = (counts[a[i]][x] + counts[b[i]][y]) % MOD;
                }
            }
        }
        return counts[s][0] % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int s = in.nextInt(), m = in.nextInt();
        int[] a = new int[s + 1];
        int[] b = new int[s + 1];
        for (int i = 1; i <= s; i++) {
            a[i] = in.nextInt();
            String y = in.next();
            b[i] = a[i] == 0 ? y.charAt(0) - 'a' : Integer.parseInt(y);
        }
        String[] words = new String[m];
        for (int i = 0; i < m; i++) words[i] = in.next();
        System.out.println(countInSong(a, b, words));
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
