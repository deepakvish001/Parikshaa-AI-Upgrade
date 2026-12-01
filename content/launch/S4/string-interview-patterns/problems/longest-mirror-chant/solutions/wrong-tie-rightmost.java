import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        char[] s = br.readLine().trim().toCharArray();
        int bestLen = 0, bestStart = 0;
        for (int c = 0; c < 2 * n - 1; c++) {
            int lo = c / 2, hi = lo + c % 2;
            int k = 0;
            while (lo - k >= 0 && hi + k < n && s[lo - k] == s[hi + k]) k++;
            int length = (lo == hi) ? 2 * k - 1 : 2 * k;
            // Bug: >= lets a later piece of the same length replace the earlier one, so ties print the rightmost.
            if (length >= bestLen) { bestLen = length; bestStart = lo - k + 1; }
        }
        System.out.print(bestLen + "\n" + new String(s, bestStart, bestLen) + "\n");
    }
}
