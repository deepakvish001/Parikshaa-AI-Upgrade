import java.io.*;
import java.util.*;

public class Main {
    // ends[i] is the last minute of the card that comes at minute i + 1, or 0 for a wish; signals[i] are its signals.
    static List<Integer> lastMinutes(int n, int[] ends, int[][] signals) {
        int words = (n >> 6) + 1;
        long[][] row = new long[n + 1][];
        int[] until = new int[n + 1];
        List<Integer> answers = new ArrayList<>();
        for (int i = 0; i < ends.length; i++) {
            int now = i + 1, e = ends[i], last = 1000000000;
            boolean wish = e == 0;
            long[] left = new long[words];
            for (int s : signals[i]) left[s >> 6] |= 1L << (s & 63);
            int w = 0;
            while (true) {
                while (w < words && left[w] == 0) w++;
                if (w == words) break;
                int p = (w << 6) + Long.numberOfTrailingZeros(left[w]);
                if (until[p] < now) {  // viz: card
                    last = 0;
                    if (!wish) {
                        row[p] = left;
                        until[p] = e;
                    }
                    break;
                }
                if (!wish && until[p] < e) {
                    long[] old = row[p];
                    row[p] = left;
                    left = old;
                    int life = until[p];
                    until[p] = e;
                    e = life;
                }
                last = Math.min(last, until[p]);  // viz: wish
                long[] other = row[p];
                for (int j = w; j < words; j++) left[j] ^= other[j];
            }
            if (wish) answers.add(last);
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] ends = new int[q];
        int[][] signals = new int[q][];
        for (int i = 0; i < q; i++) {
            int what = in.nextInt(), x = in.nextInt();
            ends[i] = what == 1 ? x : 0;
            signals[i] = new int[what == 1 ? 3 : x];
            for (int j = 0; j < signals[i].length; j++) signals[i][j] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int minute : lastMinutes(n, ends, signals)) out.append(minute).append('\n');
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
