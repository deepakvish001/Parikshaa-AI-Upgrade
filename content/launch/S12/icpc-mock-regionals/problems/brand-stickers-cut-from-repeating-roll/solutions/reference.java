import java.io.*;
import java.util.*;

public class Main {
    // Return how many copies of t are cut from the first N letters of s repeated.
    static long countCuts(String s, String t, long N) {
        int n = s.length(), m = t.length();
        int[] fail = new int[m];
        for (int i = 1, k = 0; i < m; i++) {
            while (k > 0 && t.charAt(i) != t.charAt(k)) k = fail[k - 1];
            if (t.charAt(i) == t.charAt(k)) k++;
            fail[i] = k;
        }
        boolean[] starts = new boolean[n];
        boolean any = false;
        for (int i = 0, k = 0; i < n + m - 1; i++) {
            char letter = s.charAt(i % n);
            while (k > 0 && letter != t.charAt(k)) k = fail[k - 1];
            if (letter == t.charAt(k)) k++;
            if (k == m) {
                starts[(i - m + 1) % n] = true;
                any = true;
                k = fail[k - 1];
            }
        }
        if (!any) return 0;
        long[] step = new long[n], oldPos = new long[n], oldCount = new long[n];
        for (int i = 2 * n - 1, nearest = 0; i >= 0; i--) {
            if (starts[i % n]) nearest = i;
            if (i < n) step[i] = nearest - i + m;
        }
        Arrays.fill(oldPos, -1);
        long pos = 0, done = 0;
        while (pos + step[(int) (pos % n)] <= N) {
            int place = (int) (pos % n);
            if (oldPos[place] >= 0) {
                long lap = pos - oldPos[place], gain = done - oldCount[place];
                long rounds = (N - pos) / lap;
                pos += rounds * lap;
                done += rounds * gain;
                break;
            }
            oldPos[place] = pos;
            oldCount[place] = done;
            pos += step[place]; done++;  // viz: walk
        }
        while (pos + step[(int) (pos % n)] <= N) {
            pos += step[(int) (pos % n)]; done++;  // viz: rest
        }
        return done;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        String t = in.next();
        long N = in.nextLong();
        System.out.println(countCuts(s, t, N));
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
