import java.io.*;
import java.util.*;

public class Main {
    // Bug: prints lo + 1 after the loop. lo does end at the first B, but when every batch is G it ends at n, and the
    // program prints n + 1 instead of -1.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = Integer.parseInt(br.readLine().trim());
            String s = br.readLine().trim();
            int lo = 0, hi = n - 1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (s.charAt(mid) == 'B') hi = mid - 1;
                else lo = mid + 1;
            }
            out.append(lo + 1).append('\n');
        }
        System.out.print(out);
    }
}
