import java.io.*;
import java.util.*;

public class Main {
    // Blocks with at most lim different ids, counted by the entry where the block ends.
    static long atMost(int[] a, int lim) {
        HashMap<Integer, Integer> cnt = new HashMap<>();   // id -> count in a[left..right]; an id at 0 is removed
        long total = 0;
        int left = 0;
        for (int right = 0; right < a.length; right++) {
            cnt.merge(a[right], 1, Integer::sum);
            while (cnt.size() > lim) {
                if (cnt.merge(a[left], -1, Integer::sum) == 0) cnt.remove(a[left]);
                left++;
            }
            total += right - left + 1;   // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        long ans = atMost(a, k) - atMost(a, k - 1);
        System.out.println(ans);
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
