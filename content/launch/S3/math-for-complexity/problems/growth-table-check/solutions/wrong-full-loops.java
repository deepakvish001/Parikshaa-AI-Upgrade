import java.io.*;

public class Main {
    // Bug: builds 2^n and n! with loops of n steps. The values are capped at B + 1 so they never overflow,
    // but the loops do not stop early: n can be 10^9, and 10^4 such queries need about 10^13 steps.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            String[] parts = br.readLine().trim().split(" ");
            long n = Long.parseLong(parts[0]);
            long B = Long.parseLong(parts[1]);
            long L = 64 - Long.numberOfLeadingZeros(n);
            long p = 1, f = 1;
            for (long i = 1; i <= n; i++) {
                p = (p > B / 2) ? B + 1 : p * 2;
                f = (f > B / i) ? B + 1 : f * i;
            }
            boolean[] fits = { n <= B, n * L <= B, n <= B / n, n * n <= B / n, p <= B, f <= B };
            for (int j = 0; j < 6; j++) {
                if (j > 0) out.append(' ');
                out.append(fits[j] ? "YES" : "NO");
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}
