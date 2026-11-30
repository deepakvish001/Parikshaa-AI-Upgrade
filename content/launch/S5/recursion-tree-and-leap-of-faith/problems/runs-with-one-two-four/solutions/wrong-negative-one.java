import java.io.*;
import java.util.*;

public class Main {
    // Wrong: one base case "if (n <= 1) return 1" for 0 and 1 together. It is right for
    // n = 0 and n = 1, but it also returns 1 for negative n, where the shot went past the
    // target. So ways(2) = 1 + 1 + 1 = 3 instead of 2, and everything above is too big.
    static long ways(int n) {
        if (n <= 1) return 1;
        return ways(n - 1) + ways(n - 2) + ways(n - 4);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            int n = Integer.parseInt(br.readLine().trim());
            out.append(ways(n)).append('\n');
        }
        System.out.print(out);
    }
}
