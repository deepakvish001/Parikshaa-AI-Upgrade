import java.io.*;

public class Main {
    // Total = n(n+1)(n+2) / 6. One of the 3 factors is a multiple of 3 and at least one is even,
    // so divide those first: every step stays exact and the product stays far below 2^63.
    static long totalCups(long n) {
        long[] f = {n, n + 1, n + 2};     // viz: start
        for (int j = 0; j < 3; j++) {
            if (f[j] % 3 == 0) {
                f[j] /= 3;                // viz: three
                break;
            }
        }
        for (int j = 0; j < 3; j++) {
            if (f[j] % 2 == 0) {
                f[j] /= 2;                // viz: two
                break;
            }
        }
        long total = f[0] * f[1] * f[2];   // viz: product
        return total;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        long n = Long.parseLong(br.readLine().trim());
        long answer = totalCups(n);       // viz: answer
        System.out.println(answer);
    }
}
