import java.io.*;

public class Main {
    // Bug: counts every cup of every layer one by one. Correct, but about n^2 / 2 steps: 2 * 10^12 for n = 2 * 10^6.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        long n = Long.parseLong(br.readLine().trim());
        long total = 0;
        for (long k = 1; k <= n; k++) {
            for (long row = 1; row <= k; row++) {
                total += row;
            }
        }
        System.out.println(total);
    }
}
