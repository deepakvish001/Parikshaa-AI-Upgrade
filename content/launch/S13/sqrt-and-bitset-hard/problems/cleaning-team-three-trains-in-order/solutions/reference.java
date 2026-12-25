import java.io.*;
import java.util.*;

public class Main {
    static void setMinutes(long[] row, int[] minutes) {
        for (int t : minutes) row[t >> 6] |= 1L << (t & 63);
    }

    // lines[i] has the minutes of line i + 1; a question is {a, b, c, w, v}. Return the answers.
    static int[] cleaningStarts(int T, int[][] lines, int[][] questions) {
        int words = (T >> 6) + 1;
        long[][] ready = new long[lines.length][];
        for (int i = 0; i < lines.length; i++) {
            if (lines[i].length > 200) {
                ready[i] = new long[words];
                setMinutes(ready[i], lines[i]);
            }
        }
        long[] good = new long[words + 1], other = new long[words];
        int[] answers = new int[questions.length];
        for (int j = 0; j < questions.length; j++) {
            int[] ask = questions[j];
            Arrays.fill(good, 0);
            if (ready[ask[2] - 1] == null) setMinutes(good, lines[ask[2] - 1]);
            else System.arraycopy(ready[ask[2] - 1], 0, good, 0, words);
            for (int part = 1; part >= 0; part--) {
                int line = ask[part] - 1, wait = part == 1 ? ask[4] : ask[3];
                int wide = 1;
                while (wide <= wait) {
                    int step = Math.min(wide, wait + 1 - wide);
                    int far = step >> 6, near = step & 63;
                    if (near == 0) {
                        for (int i = 0; i + far < words; i++) good[i] |= good[i + far];
                    } else {
                        for (int i = 0; i + far < words; i++) {
                            good[i] |= good[i + far] >>> near | good[i + far + 1] << (64 - near);
                        }
                    }
                    wide += step;  // viz: widen
                }
                long[] mine = ready[line];
                if (mine == null) {
                    Arrays.fill(other, 0);
                    setMinutes(other, lines[line]);
                    mine = other;
                }
                for (int i = 0; i < words; i++) good[i] &= mine[i];
            }
            for (int i = 0; i < words; i++) answers[j] += Long.bitCount(good[i]);
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), T = in.nextInt(), q = in.nextInt();
        int[][] lines = new int[k][];
        for (int i = 0; i < k; i++) {
            lines[i] = new int[in.nextInt()];
            for (int j = 0; j < lines[i].length; j++) lines[i][j] = in.nextInt();
        }
        int[][] questions = new int[q][5];
        for (int[] ask : questions) {
            for (int i = 0; i < 5; i++) ask[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : cleaningStarts(T, lines, questions)) out.append(x).append('\n');
        System.out.print(out);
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
