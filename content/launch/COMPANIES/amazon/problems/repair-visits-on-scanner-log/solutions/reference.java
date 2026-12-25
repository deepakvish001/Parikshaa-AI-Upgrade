import java.io.*;
import java.util.*;

public class Main {
    static int longestStretch(String log, int m, int k) {
        int n = log.length();
        int[] runEnd = new int[n];
        for (int i = n - 1; i >= 0; i--)
            if (log.charAt(i) == '1') runEnd[i] = i + 1 < n && log.charAt(i + 1) == '1' ? runEnd[i + 1] : i;
        int left = 0, visits = 0, runStart = 0, best = 0;
        for (int right = 0; right < n; right++) {
            if (log.charAt(right) == '1') {
                if (right == 0 || log.charAt(right - 1) != '1') runStart = right;
                if ((right - Math.max(runStart, left)) % m == 0) visits++;
            }
            while (visits > k) {
                if (log.charAt(left) == '1' && (Math.min(runEnd[left], right) - left) % m == 0) visits--;
                left++;
            }
            best = Math.max(best, right - left + 1);  // viz: grow
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int k = in.nextInt();
        String log = in.next();
        System.out.println(longestStretch(log, m, k));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
