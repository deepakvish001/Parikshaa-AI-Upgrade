import java.io.*;
import java.util.*;

public class Main {
    // Wrong: checks only that n is even, once, and never recurses on n / 2.
    // 6 and 12 are even but not powers of two, and 1 is a power of two but odd.
    static boolean isPowerOfTwo(long n) {
        return n % 2 == 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            long n = Long.parseLong(br.readLine().trim());
            out.append(isPowerOfTwo(n) ? "YES" : "NO").append('\n');
        }
        System.out.print(out);
    }
}
