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
        // TODO: your code here
        return null;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
