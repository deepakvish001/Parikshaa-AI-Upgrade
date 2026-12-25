import java.io.*;
import java.util.*;

public class Main {
    static final long P = 1_000_000_007L;

    static long[] bellWalks(String[] words, long[][][] gates, long[] lengths, int[] ends) {
        int s = words.length, m = gates[0].length;
        long[][] len = new long[62][s];
        long[][][][] blocks = new long[62][s][][];
        for (int c = 0; c < s; c++) {
            len[0][c] = 1;
            blocks[0][c] = gates[c];
        }
        int top = 0;
        while (len[top][0] < 1_000_000_000_000_000_000L) {
            for (int c = 0; c < s; c++) {
                long[][] product = null;
                for (int t = 0; t < words[c].length(); t++) {
                    int x = words[c].charAt(t) - 'A';
                    len[top + 1][c] = Math.min(len[top + 1][c] + len[top][x], 2_000_000_000_000_000_000L);
                    if (product == null) {
                        product = blocks[top][x];
                        continue;
                    }
                    long[][] next = new long[m][m];
                    for (int i = 0; i < m; i++)
                        for (int k = 0; k < m; k++)
                            for (int j = 0; j < m; j++)
                                next[i][j] = (next[i][j] + product[i][k] * blocks[top][x][k][j]) % P;
                    product = next;
                }
                blocks[top + 1][c] = product;
            }
            top++;
        }
        long[] answer = new long[lengths.length];
        for (int q = 0; q < lengths.length; q++) {
            long rem = lengths[q];
            long[] walks = new long[m];
            walks[0] = 1;
            int c = 0;
            for (int d = top - 1; d >= 0; d--) {
                for (char letter : words[c].toCharArray()) {
                    int x = letter - 'A';
                    if (len[d][x] <= rem) {
                        rem -= len[d][x];
                        long[] next = new long[m];
                        for (int i = 0; i < m; i++)
                            for (int j = 0; j < m; j++) next[j] = (next[j] + walks[i] * blocks[d][x][i][j]) % P;
                        walks = next;  // viz: take
                    } else {
                        c = x;
                        break;
                    }
                }
            }
            answer[q] = walks[ends[q] - 1];
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), s = in.nextInt(), q = in.nextInt();
        String[] words = new String[s];
        for (int k = 0; k < s; k++) words[k] = in.next();
        long[][][] gates = new long[s][m][m];
        for (int k = 0; k < s; k++)
            for (int i = 0; i < m; i++) {
                String row = in.next();
                for (int j = 0; j < m; j++) gates[k][i][j] = row.charAt(j) - '0';
            }
        long[] lengths = new long[q];
        int[] ends = new int[q];
        for (int i = 0; i < q; i++) {
            lengths[i] = in.nextLong();
            ends[i] = in.nextInt();
        }
        for (long value : bellWalks(words, gates, lengths, ends)) System.out.println(value);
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
