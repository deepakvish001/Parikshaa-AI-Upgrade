import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long x = in.nextLong();
        long[] w = new long[n];
        long total = 0;
        for (int i = 0; i < n; i++) {
            w[i] = in.nextLong();
            total += w[i];
        }
        // Unloading x tonnes from the 2 ends leaves a middle block that holds total - x tonnes.
        // Fewest moves = n - (the longest middle block with exactly that sum).
        long target = total - x;
        if (target < 0) {
            System.out.println(-1);
            return;
        }
        int keep = -1;          // length of the longest block with sum == target; -1 = none yet
        long cur = 0;           // sum of w[left..right]
        int left = 0;
        for (int right = 0; right < n; right++) {
            cur += w[right];   // viz: add
            while (cur > target) {
                cur -= w[left];
                left++;   // viz: drop
            }
            if (cur == target) {
                keep = Math.max(keep, right - left + 1);   // viz: match
            }
        }
        System.out.println(keep >= 0 ? n - keep : -1);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
