import java.io.*;
import java.util.*;

public class Main {
    static int bestStock(int n, int M, int S, int[] cost, int[] area, int[] gain) {
        int[][] best = new int[M + 1][S + 1];
        for (int i = 0; i < n; i++) {
            for (int money = M; money >= cost[i]; money--) {
                for (int room = S; room >= area[i]; room--) {
                    int with = best[money - cost[i]][room - area[i]] + gain[i];
                    if (with > best[money][room]) best[money][room] = with;
                }
            }
            int now = best[M][S];  // viz: lot
        }
        return best[M][S];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int M = in.nextInt();
        int S = in.nextInt();
        int[] cost = new int[n], area = new int[n], gain = new int[n];
        for (int i = 0; i < n; i++) {
            cost[i] = in.nextInt();
            area[i] = in.nextInt();
            gain[i] = in.nextInt();
        }
        System.out.println(bestStock(n, M, S, cost, area, gain));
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
