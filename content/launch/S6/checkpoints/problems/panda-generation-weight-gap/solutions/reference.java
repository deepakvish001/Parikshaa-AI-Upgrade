import java.io.*;
import java.util.*;

public class Main {
    // weight[i] and parent[i] belong to panda i (index 0 unused). Return {generation, gap}.
    static int[] widestGeneration(int n, int[] weight, int[] parent) {
        int[] gen = new int[n + 1], low = new int[n], high = new int[n];
        gen[1] = 1;
        low[0] = high[0] = weight[1];
        int count = 1;
        for (int i = 2; i <= n; i++) {
            int g = gen[parent[i]] + 1;
            gen[i] = g;
            if (g > count) {
                low[count] = high[count] = weight[i];
                count++;
            }
            low[g - 1] = Math.min(low[g - 1], weight[i]);
            high[g - 1] = Math.max(high[g - 1], weight[i]);  // viz: place
        }
        int best = 0;
        for (int g = 1; g < count; g++)
            if (high[g] - low[g] > high[best] - low[best]) best = g;
        return new int[] {best + 1, high[best] - low[best]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] weight = new int[n + 1], parent = new int[n + 1];
        for (int i = 1; i <= n; i++) weight[i] = in.nextInt();
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        int[] a = widestGeneration(n, weight, parent);
        System.out.println(a[0] + " " + a[1]);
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
