import java.io.*;
import java.util.*;

public class Main {
    // An arrangement is one number: 4 bits per thread. Packed values are code * 32 + cards used.
    // Returns {packed, ways}: one entry for each arrangement, with its fewest cards.
    static long[][] spread(long start, int[][] cards, int from, int step, int how) {
        int size = 1;
        for (int k = 0; k < how; k++) size *= 3;
        long[] all = new long[size];
        all[0] = start * 32;
        int have = 1, t = cards[0].length;
        for (int k = 0; k < how; k++) {
            int[] p = cards[from + k * step];  // viz: card
            int[] up = new int[t], down = new int[t];
            for (int h = 0; h < t; h++) {
                up[h] = p[h] - 1;
                down[p[h] - 1] = h;
            }
            for (int i = 0; i < have; i++) {
                long code = all[i] / 32, a = 0, b = 0;
                for (int x = 0; x < t; x++) {
                    int h = (int) ((code >> (4 * x)) & 15);
                    a |= (long) up[h] << (4 * x);
                    b |= (long) down[h] << (4 * x);
                }
                long used = all[i] % 32 + 1;
                all[have + 2 * i] = a * 32 + used;
                all[have + 2 * i + 1] = b * 32 + used;
            }
            have *= 3;
        }
        Arrays.sort(all);
        long[] packed = new long[size], ways = new long[size];
        int m = 0;
        for (int i = 0; i < size; i++) {
            if (m > 0 && packed[m - 1] / 32 == all[i] / 32) {
                if (packed[m - 1] == all[i]) ways[m - 1]++;
            } else {
                packed[m] = all[i];
                ways[m++] = 1;
            }
        }
        return new long[][] {Arrays.copyOf(packed, m), Arrays.copyOf(ways, m)};
    }

    // Return {cards used, ways}, or {-1, 0}.
    static long[] fewestCards(int[] goal, int[][] cards) {
        int t = goal.length, n = cards.length, half = n / 2;
        long start = 0, end = 0;
        for (int x = 0; x < t; x++) {
            start |= (long) x << (4 * x);
            end |= (long) (goal[x] - 1) << (4 * x);
        }
        long[][] first = spread(start, cards, 0, 1, half);
        long[][] second = spread(end, cards, n - 1, -1, n - half);
        long best = -1, total = 0;
        int j = 0;
        for (int i = 0; i < first[0].length; i++) {
            long code = first[0][i] / 32;
            while (j < second[0].length && second[0][j] / 32 < code) j++;
            if (j == second[0].length || second[0][j] / 32 != code) continue;
            long need = first[0][i] % 32 + second[0][j] % 32;
            if (best < 0 || need < best) {
                best = need;
                total = 0;
            }
            if (need == best) total += first[1][i] * second[1][j];
        }
        return new long[] {best, total};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int t = in.nextInt();
        int[] goal = new int[t];
        for (int x = 0; x < t; x++) goal[x] = in.nextInt();
        int[][] cards = new int[n][t];
        for (int i = 0; i < n; i++)
            for (int x = 0; x < t; x++) cards[i][x] = in.nextInt();
        long[] answer = fewestCards(goal, cards);
        if (answer[0] < 0) System.out.println(-1);
        else System.out.println(answer[0] + " " + answer[1]);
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
