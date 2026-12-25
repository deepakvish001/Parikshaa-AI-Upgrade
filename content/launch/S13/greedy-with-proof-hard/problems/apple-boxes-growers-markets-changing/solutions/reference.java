import java.io.*;
import java.util.*;

public class Main {
    // Change number i is t[i] and x[i] as in the input, x from 1. Return the q + 1 answers.
    static long[] mostBoxes(int w, int[] growers, int[] markets, int[] t, int[] x) {
        int n = growers.length;
        int[] upto = new int[100002];  // upto[v]: how many growers have at most v boxes
        long base = 0;
        for (int r : growers) {
            upto[r]++;
            base += r;
        }
        for (int v = 1; v < upto.length; v++) upto[v] += upto[v - 1];
        int size = 1;
        while (size < n + 1) size *= 2;
        // The bound for i is base plus step[0..i].
        long[] step = new long[2 * size], low = new long[2 * size], full = new long[n + 2];
        for (int c : markets) {
            if (c / w >= n) {
                full[n]++;
            } else {
                full[c / w]++;
                step[size + c / w + 1] += c % w;
            }
        }
        int[] sorted = growers.clone();
        Arrays.sort(sorted);
        for (int i = n; i >= 1; i--) {
            full[i] += full[i + 1];
            step[size + i] += full[i] * w - sorted[n - i];
        }
        for (int y = size; y < 2 * size; y++) low[y] = step[y];
        for (int y = size - 1; y > 0; y--) {
            step[y] = step[2 * y] + step[2 * y + 1];
            low[y] = Math.min(low[2 * y], step[2 * y] + low[2 * y + 1]);
        }
        long[] answers = new long[t.length + 1];
        answers[0] = base + low[1];
        for (int i = 0; i < t.length; i++) {
            int at = x[i] - 1, place, more;
            if (t[i] == 1) {
                int v = growers[at]++;
                place = n - upto[v] + 1;  // the last of the equal ones, counted from the largest
                upto[v]--;
                base++;
                more = -1;
            } else if (t[i] == 2) {
                int v = growers[at]--;
                place = n - upto[v - 1];
                upto[v - 1]++;
                base--;
                more = 1;
            } else if (t[i] == 3) {
                place = markets[at]++ / w + 1;
                more = 1;
            } else {
                place = (markets[at]-- + w - 1) / w;
                more = -1;
            }
            if (place <= n) {
                int y = size + place;
                step[y] += more;
                low[y] += more;
                for (y /= 2; y > 0; y /= 2) {
                    step[y] = step[2 * y] + step[2 * y + 1];
                    low[y] = Math.min(low[2 * y], step[2 * y] + low[2 * y + 1]);
                }
            }
            answers[i + 1] = base + low[1];  // viz: change
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt(), w = in.nextInt();
        int[] growers = new int[n], markets = new int[m], t = new int[q], x = new int[q];
        for (int i = 0; i < n; i++) growers[i] = in.nextInt();
        for (int i = 0; i < m; i++) markets[i] = in.nextInt();
        for (int i = 0; i < q; i++) {
            t[i] = in.nextInt();
            x[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long a : mostBoxes(w, growers, markets, t, x)) out.append(a).append('\n');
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
