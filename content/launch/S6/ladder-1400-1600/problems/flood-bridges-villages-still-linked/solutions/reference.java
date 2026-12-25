import java.io.*;
import java.util.*;

public class Main {
    // parent[i], height[i] are for places 2..n. Return one count for each level.
    static int[] linkedVillages(int n, int[] parent, int[] height, int[] levels) {
        int[] low = new int[n + 1];
        java.util.Arrays.fill(low, Integer.MAX_VALUE);
        for (int i = 2; i <= n; i++) low[i] = Math.min(low[parent[i]], height[i]);
        int[] values = new int[n - 1];
        for (int i = 2; i <= n; i++) values[i - 2] = low[i];
        java.util.Arrays.sort(values);
        int[] counts = new int[levels.length];
        for (int j = 0; j < levels.length; j++) {
            int left = 0, right = values.length;
            while (left < right) {
                int mid = (left + right) / 2;
                if (values[mid] <= levels[j]) left = mid + 1;
                else right = mid;
            }
            counts[j] = 1 + values.length - left;  // viz: ask
        }
        return counts;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] parent = new int[n + 1];
        int[] height = new int[n + 1];
        for (int i = 2; i <= n; i++) {
            parent[i] = in.nextInt();
            height[i] = in.nextInt();
        }
        int[] levels = new int[q];
        for (int j = 0; j < q; j++) levels[j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int count : linkedVillages(n, parent, height, levels)) out.append(count).append(' ');
        System.out.println(out.toString().trim());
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
