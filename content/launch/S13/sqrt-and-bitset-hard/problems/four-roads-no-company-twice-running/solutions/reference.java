import java.io.*;
import java.util.*;

public class Main {
    // roads[i] = {a, b, company}. Return the number of loop drives with the discount.
    static long tollLoops(int n, int k, int[][] roads) {
        int[] degree = new int[n + 1];
        for (int[] r : roads) {
            degree[r[0]]++;
            degree[r[1]]++;
        }
        int m = roads.length;
        int[] from = new int[m + 2];
        for (int j = 1; j <= n; j++) from[degree[j] + 1]++;
        for (int d = 1; d <= m + 1; d++) from[d] += from[d - 1];
        int[] place = new int[n + 1];
        for (int j = 1; j <= n; j++) place[j] = from[degree[j]]++;
        int[][] near = new int[n][];
        for (int j = 1; j <= n; j++) near[place[j]] = new int[degree[j]];
        int[] used = new int[n];
        for (int[] r : roads) {
            int a = place[r[0]], b = place[r[1]];
            near[a][used[a]++] = b * k + r[2] - 1;
            near[b][used[b]++] = a * k + r[2] - 1;
        }
        for (int[] row : near) Arrays.sort(row);
        int[] byEnd = new int[n], byStart = new int[n * k], byLast = new int[n * k], exact = new int[n * k * k];
        long total = 0;
        for (int u = 0; u < n; u++) {
            for (int pass = 0; pass < 2; pass++) {
                for (int road : near[u]) {
                    int v = road / k, x = road % k;
                    if (v >= u) break;
                    for (int last : near[v]) {
                        int w = last / k;
                        if (w >= u) break;
                        if (last - w * k == x) continue;
                        int start = w * k + x, both = last * k + x;  // viz: middle
                        if (pass == 0) {
                            total += byEnd[w]++;
                            total -= byStart[start]++;
                            total -= byLast[last]++;
                            total += exact[both]++;
                        } else {
                            byEnd[w] = byStart[start] = byLast[last] = exact[both] = 0;
                        }
                    }
                }
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[][] roads = new int[m][3];
        for (int[] r : roads) {
            for (int i = 0; i < 3; i++) r[i] = in.nextInt();
        }
        System.out.println(tollLoops(n, k, roads));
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
