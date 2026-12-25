import java.io.*;
import java.util.*;

public class Main {
    static int costlyTowers(int n, int[][] edges) {
        int[] head = new int[n + 1], next = new int[2 * edges.length + 1], to = new int[2 * edges.length + 1];
        int used = 0;
        for (int[] e : edges) {
            to[++used] = e[1];
            next[used] = head[e[0]];
            head[e[0]] = used;
            to[++used] = e[0];
            next[used] = head[e[1]];
            head[e[1]] = used;
        }
        int[] band = new int[n + 1];
        Arrays.fill(band, -1);
        int[] group = new int[n];
        int total = 0;
        for (int s = 1; s <= n; s++) {
            if (band[s] >= 0) continue;
            band[s] = 0;
            int size = 1;
            group[0] = s;
            int[] count = {1, 0};
            for (int i = 0; i < size; i++) {
                int a = group[i];
                for (int k = head[a]; k > 0; k = next[k]) {
                    int b = to[k];
                    if (band[b] < 0) {
                        band[b] = 1 - band[a];  // viz: paint
                        count[band[b]]++;
                        group[size++] = b;
                    } else if (band[b] == band[a]) {
                        return -1;
                    }
                }
            }
            total += Math.min(count[0], count[1]);  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] edges = new int[m][2];
        for (int i = 0; i < m; i++) {
            edges[i][0] = in.nextInt();
            edges[i][1] = in.nextInt();
        }
        System.out.println(costlyTowers(n, edges));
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
