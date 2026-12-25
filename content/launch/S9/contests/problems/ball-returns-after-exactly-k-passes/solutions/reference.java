import java.io.*;
import java.util.*;

public class Main {
    // p[i] is the player that player i passes to; p[0] is not used.
    static int fewestSwaps(int n, int k, int[] p) {
        boolean[] seen = new boolean[n + 1];
        int[] count = new int[n + 1];
        int first = 0;
        for (int start = 1; start <= n; start++) {
            int len = 0;
            for (int at = start; !seen[at]; at = p[at]) {
                seen[at] = true;
                len++;
            }
            if (start == 1) first = len;
            else if (len > 0) count[len]++;
        }
        if (first >= k) return first == k ? 0 : 1;
        int need = k - first;
        int[] others = new int[n];
        int total = 0;
        for (int len = n; len >= 1; len--)
            for (int c = 0; c < count[len]; c++) others[total++] = len;
        int least = 0, have = 0;
        while (have < need) {
            have += others[least];  // viz: take
            least++;
        }
        int[] fewest = new int[need + 1];
        Arrays.fill(fewest, n + 1);
        fewest[0] = 0;
        for (int len = n; len >= 1; len--)
            for (int left = count[len], take = 1; left > 0; take *= 2) {
                int t = Math.min(take, left), w = len * t;  // t equal circles as one bundle
                left -= t;
                for (int s = need; s >= w; s--) fewest[s] = Math.min(fewest[s], fewest[s - w] + t);  // viz: pack
            }
        return fewest[need] == least ? least : least + 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] p = new int[n + 1];
        for (int i = 1; i <= n; i++) p[i] = in.nextInt();
        System.out.println(fewestSwaps(n, k, p));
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
