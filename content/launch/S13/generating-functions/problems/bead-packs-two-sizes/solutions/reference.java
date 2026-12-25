import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;

    // parts[m] = number of partitions of m, from parts[m-1] + parts[m-2] - parts[m-5] - parts[m-7] + ...
    static long[] partitions(int top) {
        long[] parts = new long[top + 1];
        parts[0] = 1;
        for (int m = 1; m <= top; m++) {
            long sum = 0;
            for (int k = 1; k * (3 * k - 1) / 2 <= m; k++) {
                int w = k * (3 * k - 1) / 2;
                long two = parts[m - w] + (w + k <= m ? parts[m - w - k] : 0);
                sum += k % 2 == 1 ? two : -two;
            }
            parts[m] = (sum % MOD + MOD) % MOD;  // viz: part
        }
        return parts;
    }

    // Sum of parts[i] * parts[j] over a * i + b * j = rest.
    static long pairs(long[] parts, long rest, long a, long b, long step) {
        long i = 0, sum = 0;
        while (a * i <= rest && (rest - a * i) % b != 0) i++;
        for (; a * i <= rest; i += step) sum = (sum + parts[(int) i] * parts[(int) ((rest - a * i) / b)]) % MOD;
        return sum;
    }

    static int common(int x, int y) {
        return y == 0 ? x : common(y, x % y);
    }

    // questions[i] = {n, a, b}. Return the answer to every question.
    static long[] countCollections(int[][] questions) {
        int top = 0;
        for (int[] q : questions) top = Math.max(top, q[0] / Math.min(q[1], q[2]));
        long[] parts = partitions(top), answers = new long[questions.length];
        for (int x = 0; x < questions.length; x++) {
            int n = questions[x][0], a = questions[x][1], b = questions[x][2];
            int g = common(a, b);
            long both = (long) (a / g) * b, total = 0;
            for (long k = 0; n % g == 0 && k * (3 * k - 1) / 2 * both <= n; k++) {
                long w = k * (3 * k - 1) / 2;
                long two = pairs(parts, n - w * both, a, b, b / g);
                if (k > 0 && (w + k) * both <= n) two += pairs(parts, n - (w + k) * both, a, b, b / g);
                total += k % 2 == 0 ? two : -two;
            }
            answers[x] = (total % MOD + MOD) % MOD;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        int[][] questions = new int[t][3];
        for (int[] q : questions) for (int i = 0; i < 3; i++) q[i] = in.nextInt();
        for (long x : countCollections(questions)) System.out.println(x);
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
