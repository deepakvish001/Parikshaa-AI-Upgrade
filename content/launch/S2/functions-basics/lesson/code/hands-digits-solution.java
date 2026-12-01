import java.io.*;
import java.util.*;

public class Main {
    // Return how many digits n has (n >= 0). Careful: 0 has 1 digit.
    static int countDigits(long n) {
        int count = 1;
        while (n >= 10) {
            n /= 10;
            count++;
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            long n = Long.parseLong(br.readLine().trim());
            out.append(countDigits(n)).append('\n');
        }
        System.out.print(out);
    }
}
