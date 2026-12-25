import java.io.*;
import java.util.*;

public class Main {
    static long[] bestAverage(int k, String[] words, int[] score) {
        int cap = 1;
        for (String word : words) cap += word.length();
        int[][] go = new int[cap][6];
        long[] gain = new long[cap];
        int size = 1;
        for (int i = 0; i < words.length; i++) {
            int u = 0;
            for (int j = 0; j < words[i].length(); j++) {
                int c = words[i].charAt(j) - 'a';
                if (go[u][c] == 0) go[u][c] = size++;
                u = go[u][c];
            }
            gain[u] += score[i];
        }
        int[] fail = new int[size];
        int[] order = new int[size];
        int tail = 1;
        for (int at = 0; at < tail; at++) {
            int u = order[at];
            if (u != 0) gain[u] += gain[fail[u]];
            for (int c = 0; c < k; c++) {
                int v = go[u][c];
                if (v != 0) {
                    fail[v] = u != 0 ? go[fail[u]][c] : 0;
                    order[tail++] = v;
                } else if (u != 0) {
                    go[u][c] = go[fail[u]][c];
                }
            }
        }
        final long LOW = Long.MIN_VALUE;
        long[][] rows = new long[size + 1][size];
        for (int length = 1; length <= size; length++) {
            Arrays.fill(rows[length], LOW);
            for (int u = 0; u < size; u++) {
                if (rows[length - 1][u] == LOW) continue;
                for (int c = 0; c < k; c++) {
                    int v = go[u][c];
                    rows[length][v] = Math.max(rows[length][v], rows[length - 1][u] + gain[v]);  // viz: length
                }
            }
        }
        long p = 0, q = 0;
        for (int v = 0; v < size; v++) {
            long last = rows[size][v];
            if (last == LOW) continue;
            long a = 0, b = 0;
            for (int i = 0; i < size; i++) {
                if (rows[i][v] == LOW) continue;
                long top = last - rows[i][v], bottom = size - i;
                if (b == 0 || top * b < a * bottom) {
                    a = top;
                    b = bottom;
                }
            }
            if (q == 0 || a * q > p * b) {
                p = a;
                q = b;
            }
        }
        long x = Math.abs(p), y = q;
        while (x != 0) {
            long t = y % x;
            y = x;
            x = t;
        }
        return new long[] {p / y, q / y};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), m = in.nextInt();
        String[] words = new String[m];
        int[] score = new int[m];
        for (int i = 0; i < m; i++) {
            words[i] = in.next();
            score[i] = in.nextInt();
        }
        long[] answer = bestAverage(k, words, score);
        System.out.println(answer[0] + " " + answer[1]);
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
