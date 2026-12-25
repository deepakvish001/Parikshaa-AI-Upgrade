import java.io.*;
import java.util.*;

public class Main {
    static long[] countStrides(long n, long[][] questions) {
        long[] primes = new long[40];
        int k = 0;
        long rest = n;
        for (long d = 2; d * d <= rest; d++) {
            if (rest % d != 0) continue;
            primes[k++] = d;
            while (rest % d == 0) rest /= d;
        }
        if (rest > 1) primes[k++] = rest;
        long[] answers = new long[questions.length];
        long[] value = new long[1 << 12];
        int[] sign = new int[1 << 12];
        for (int j = 0; j < questions.length; j++) {
            long x = questions[j][0], last = questions[j][1];
            value[0] = 1;
            sign[0] = 1;
            int have = 1;
            for (int a = 0; a < k; a++) {
                long p = primes[a], power = p;
                while (n % power == 0 && x % power == 0) power *= p;
                if (n % power != 0) continue;
                for (int i = 0; i < have; i++) {
                    value[have + i] = value[i] * power;
                    sign[have + i] = -sign[i];
                }
                have *= 2;
            }
            long total = 0;
            for (int i = 0; i < have; i++) {
                total += sign[i] * (last / value[i]);  // viz: term
            }
            answers[j] = total;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        int q = in.nextInt();
        long[][] questions = new long[q][2];
        for (int j = 0; j < q; j++) {
            questions[j][0] = in.nextLong();
            questions[j][1] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (long answer : countStrides(n, questions)) out.append(answer).append('\n');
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
