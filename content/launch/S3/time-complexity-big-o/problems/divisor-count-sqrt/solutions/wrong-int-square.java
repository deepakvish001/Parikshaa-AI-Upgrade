import java.io.*;

public class Main {
    // Bug: i is an int, so i * i is computed in 32 bits. From i = 46341 it wraps to a negative number,
    // which is always <= n, so for n above 2^31 the loop never stops in time.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        long n = Long.parseLong(br.readLine().trim());
        int count = 0;
        for (int i = 1; i * i <= n; i++) {
            if (n % i == 0) count += (i * i == n) ? 1 : 2;
        }
        System.out.println(count);
    }
}
