import java.io.*;

public class Main {
    // Bug: always adds 2 for a divisor i, so when n is a perfect square the root is counted twice.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        long n = Long.parseLong(br.readLine().trim());
        int count = 0;
        for (long i = 1; i * i <= n; i++) {
            if (n % i == 0) count += 2;
        }
        System.out.println(count);
    }
}
