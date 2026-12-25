import java.io.*;
import java.util.*;

public class Main {
    static final int SIZE = 1 << 17;

    static List<long[]> packCrates(int[] kinds, long[] values) {
        long[] cnt = new long[SIZE + 1];
        long[] tot = new long[SIZE + 1];
        List<long[]> answers = new ArrayList<>();
        for (int e = 0; e < kinds.length; e++) {
            long x = values[e];
            if (kinds[e] != 3) {
                int step = kinds[e] == 1 ? 1 : -1;
                for (int i = (int) x; i <= SIZE; i += i & -i) {
                    cnt[i] += step;
                    tot[i] += step * x;
                }
                continue;
            }
            long free = x, taken = 0;
            while (true) {
                long k = 0, s = 0;
                for (int i = (int) Math.min(free, SIZE); i > 0; i &= i - 1) {
                    k += cnt[i];
                    s += tot[i];
                }
                if (k == 0) break;
                if (s <= free) {
                    taken += k;
                    free -= s;
                    break;
                }
                long need = s - free, below = 0, total = 0;
                int pos = 0;
                for (int half = SIZE; half > 0; half >>= 1) {
                    if (pos + half <= SIZE && total + tot[pos + half] < need) {
                        pos += half;
                        total += tot[pos];
                        below += cnt[pos];
                    }
                }
                long w = pos + 1;
                long left = (need - total + w - 1) / w;
                taken += k - below - left;
                free -= s - total - left * w;  // viz: jump
            }
            answers.add(new long[] {taken, free});
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[] kinds = new int[q];
        long[] values = new long[q];
        for (int i = 0; i < q; i++) {
            kinds[i] = in.nextInt();
            values[i] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (long[] a : packCrates(kinds, values)) out.append(a[0]).append(' ').append(a[1]).append('\n');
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
