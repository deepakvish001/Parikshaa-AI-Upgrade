import java.io.*;
import java.util.*;

public class Main {
    // Wrong: builds the reverse in an int. For a mirror number above 2147483647,
    // such as 3000000003, rev wraps around to a negative value without any error,
    // so the comparison fails and it prints NO.
    static int reverseNumber(long n) {
        int rev = 0;
        while (n > 0) {
            rev = rev * 10 + (int) (n % 10);
            n /= 10;
        }
        return rev;
    }

    static boolean isMirror(long n) {
        return reverseNumber(n) == n;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            long n = Long.parseLong(br.readLine().trim());
            out.append(isMirror(n) ? "YES" : "NO").append('\n');
        }
        System.out.print(out);
    }
}
