import java.io.*;
import java.util.*;

public class Main {
    static final int MOD = 998244353;

    static long power(long b, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % MOD)
            if ((e & 1) == 1) r = r * b % MOD;
        return r;
    }

    static void ntt(int[] a, boolean inverse) {
        int n = a.length;
        int[] w = new int[n];
        for (int h = 1; h < n; h *= 2) {
            long step = power(3, (MOD - 1) / (2 * h)), cur = 1;
            if (inverse) step = power(step, MOD - 2);
            for (int j = 0; j < h; j++, cur = cur * step % MOD) w[h + j] = (int) cur;
        }
        for (int k = 1; k < n; k *= 2) {
            int h = inverse ? k : n / (2 * k);
            for (int s = 0; s < n; s += 2 * h)
                for (int j = 0; j < h; j++) {
                    int u = a[s + j], v = a[s + j + h];
                    if (inverse) v = (int) ((long) v * w[h + j] % MOD);
                    int sum = u + v >= MOD ? u + v - MOD : u + v;
                    int dif = u - v < 0 ? u - v + MOD : u - v;
                    a[s + j] = sum;
                    a[s + j + h] = inverse ? dif : (int) ((long) dif * w[h + j] % MOD);
                }
        }
    }

    static int[] multiply(int[] a, int[] b) {
        int size = a.length + b.length - 1, n = 1;
        while (n < size) n *= 2;
        int[] x = Arrays.copyOf(a, n), y = Arrays.copyOf(b, n);
        ntt(x, false);
        ntt(y, false);
        long scale = power(n, MOD - 2);
        for (int i = 0; i < n; i++) x[i] = (int) ((long) x[i] * y[i] % MOD * scale % MOD);
        ntt(x, true);
        return Arrays.copyOf(x, size);
    }

    // 0 is a smudged note. Return the starts (from 1) where the tune fits after adding one number.
    static List<Integer> tuneStarts(int[] song, int[] tune) {
        int n = song.length, m = tune.length;
        int[] inSong = new int[n], inTune = new int[m], flipped = new int[m], songSq = new int[n], tuneSq = new int[m];
        for (int i = 0; i < n; i++) {
            inSong[i] = song[i] > 0 ? 1 : 0;
            songSq[i] = song[i] * song[i];
        }
        for (int i = 0; i < m; i++) {
            flipped[i] = tune[m - 1 - i];
            inTune[i] = flipped[i] > 0 ? 1 : 0;
            tuneSq[i] = flipped[i] * flipped[i];
        }
        int[] both = multiply(inSong, inTune), songSum = multiply(song, inTune), tuneSum = multiply(inSong, flipped);
        int[] sq1 = multiply(songSq, inTune), sq2 = multiply(inSong, tuneSq), cross = multiply(song, flipped);
        List<Integer> out = new ArrayList<>();
        for (int s = 0; s <= n - m; s++) {
            int at = m - 1 + s;
            long k = both[at];
            long total = songSum[at] - tuneSum[at];
            long squares = (long) sq1[at] - 2L * cross[at] + sq2[at];
            if (k * squares == total * total) out.add(s + 1);  // viz: check
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] song = new int[n], tune = new int[m];
        for (int i = 0; i < n; i++) song[i] = in.nextInt();
        for (int i = 0; i < m; i++) tune[i] = in.nextInt();
        List<Integer> out = tuneStarts(song, tune);
        System.out.println(out.size());
        StringBuilder text = new StringBuilder();
        for (int x : out) text.append(x).append(' ');
        if (!out.isEmpty()) System.out.println(text.toString().trim());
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
