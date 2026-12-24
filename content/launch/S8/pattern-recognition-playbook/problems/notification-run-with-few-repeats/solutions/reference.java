import java.io.*;
import java.util.*;

public class Main {
    // Return the length of the longest stretch with at most k repeats.
    static int longestCalm(int[] apps, int k) {
        HashMap<Integer, Integer> seen = new HashMap<>();
        int repeats = 0, left = 0, best = 0;
        for (int right = 0; right < apps.length; right++) {
            int before = seen.getOrDefault(apps[right], 0);
            if (before > 0) repeats++;
            seen.put(apps[right], before + 1);  // viz: take
            while (repeats > k) {
                int old = apps[left];
                int now = seen.get(old) - 1;
                seen.put(old, now);
                if (now > 0) repeats--;
                left++;  // viz: drop
            }
            best = Math.max(best, right - left + 1);
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] apps = new int[n];
        for (int i = 0; i < n; i++) apps[i] = in.nextInt();
        System.out.println(longestCalm(apps, k));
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
