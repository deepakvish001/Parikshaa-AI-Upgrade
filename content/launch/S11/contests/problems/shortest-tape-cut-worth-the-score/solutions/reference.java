import java.io.*;
import java.util.*;

public class Main {
    static final class Machine {
        int[][] go;
        int[] fail, depth;
        long[] total;

        Machine(String[] words, long[] values, boolean reversed) {
            int cap = 1;
            for (String w : words) cap += w.length();
            go = new int[cap][26];
            fail = new int[cap];
            depth = new int[cap];
            total = new long[cap];
            int size = 1;
            for (int i = 0; i < words.length; i++) {
                String w = reversed ? new StringBuilder(words[i]).reverse().toString() : words[i];
                int node = 0;
                for (int k = 0; k < w.length(); k++) {
                    int c = w.charAt(k) - 'a';
                    if (go[node][c] == 0) {
                        depth[size] = depth[node] + 1;
                        go[node][c] = size++;
                    }
                    node = go[node][c];
                }
                total[node] += values[i];
            }
            int[] order = new int[size];
            int tail = 1;
            for (int i = 0; i < tail; i++) {
                int node = order[i];
                for (int c = 0; c < 26; c++) {
                    int next = go[node][c];
                    if (next != 0 && depth[next] == depth[node] + 1) {
                        fail[next] = node != 0 ? go[fail[node]][c] : 0;
                        total[next] += total[fail[next]];
                        order[tail++] = next;
                    } else {
                        go[node][c] = node != 0 ? go[fail[node]][c] : 0;
                    }
                }
            }
        }
    }

    static int[] shortestCut(String[] words, long[] values, long need, String tape) {
        Machine front = new Machine(words, values, false);
        Machine back = new Machine(words, values, true);
        int n = tape.length();
        int[] ahead = new int[n];
        for (int i = n - 1, node = 0; i >= 0; i--) ahead[i] = node = back.go[node][tape.charAt(i) - 'a'];
        int[][] up = new int[17][];
        up[0] = back.fail;
        for (int j = 1; j < 17; j++) {
            up[j] = new int[up[0].length];
            for (int x = 0; x < up[j].length; x++) up[j][x] = up[j - 1][up[j - 1][x]];
        }
        int[] best = null;
        long worth = 0;
        int left = 0, state = 0;
        for (int right = 0; right < n; right++) {
            state = front.go[state][tape.charAt(right) - 'a'];
            worth += front.total[state];  // viz: add
            while (true) {
                int size = right - left + 1;
                if (size == 0) break;
                int node = ahead[left];
                if (back.depth[node] > size) {
                    for (int j = 16; j >= 0; j--) {
                        if (back.depth[up[j][node]] > size) node = up[j][node];
                    }
                    node = back.fail[node];
                }
                if (worth - back.total[node] < need) break;
                worth -= back.total[node];  // viz: cut
                left++;
                if (front.depth[state] > size - 1) state = front.fail[state];
            }
            int size = right - left + 1;
            if (worth >= need && (best == null || size < best[0])) best = new int[] {size, left + 1};
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        long need = in.nextLong();
        String[] words = new String[m];
        long[] values = new long[m];
        for (int i = 0; i < m; i++) {
            words[i] = in.next();
            values[i] = in.nextLong();
        }
        int[] best = shortestCut(words, values, need, in.next());
        System.out.println(best == null ? "-1" : best[0] + " " + best[1]);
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
