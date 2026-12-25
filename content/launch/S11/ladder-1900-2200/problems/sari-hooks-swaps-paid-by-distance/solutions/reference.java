import java.io.*;
import java.util.*;

public class Main {
    // home[i] (i = 1..n) is where the sari on hook i belongs. Return the swaps.
    static List<int[]> planSwaps(int n, int[] home) {
        int[] at = home.clone();
        List<int[]> swaps = new ArrayList<>();
        for (int target = n; target >= 1; target--) {
            int pos = 1;
            while (at[pos] != target) pos++;
            for (int j = pos + 1; j <= target; j++) {
                if (at[j] <= pos) {
                    swaps.add(new int[] {pos, j});  // viz: swap
                    int t = at[pos];
                    at[pos] = at[j];
                    at[j] = t;
                    pos = j;
                }
            }
        }
        return swaps;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] home = new int[n + 1];
        for (int i = 1; i <= n; i++) home[i] = in.nextInt();
        List<int[]> swaps = planSwaps(n, home);
        StringBuilder out = new StringBuilder();
        out.append(swaps.size()).append('\n');
        for (int[] s : swaps) out.append(s[0]).append(' ').append(s[1]).append('\n');
        System.out.print(out);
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
