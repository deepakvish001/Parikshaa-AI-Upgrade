import java.io.*;
import java.util.*;

public class Main {
    static int[] slot, states = new int[5000], nextStates = new int[5000];
    static long[] best = new long[5000], nextBest = new long[5000];
    static int nextSize;

    static void keep(int to, long profit, int here, long cell) {
        int down = to & ((4 << here) - 1);
        if ((Integer.bitCount((down | down >> 1) & 0x55555) & 1) == 1) profit += cell;
        if (slot[to] < 0) {
            slot[to] = nextSize;
            nextStates[nextSize] = to;
            nextBest[nextSize++] = profit;
        } else {
            nextBest[slot[to]] = Math.max(nextBest[slot[to]], profit);
        }
    }

    // Return the largest profit.
    static long bestLoop(int n, int m, long w, long[][] value) {
        // two bits for each open end on the border: 0 none, 1 left end of a piece, 2 right end
        slot = new int[1 << (2 * m + 4)];
        Arrays.fill(slot, -1);
        int size = 1;
        states[0] = 0;
        best[0] = 0;
        long answer = Long.MIN_VALUE;
        for (int i = 0; i <= n; i++) {
            for (int j = 0; j <= m; j++) {
                int here = 2 * j, there = here + 2;
                long cell = i < n && j < m ? value[i][j] : 0;
                nextSize = 0;
                for (int s = 0; s < size; s++) {
                    int state = states[s], left = state >> here & 3, up = state >> there & 3;
                    int rest = state & ~(15 << here);
                    long profit = best[s];
                    if (left == 0 && up == 0) {
                        keep(rest, profit, here, cell);
                        if (i < n && j < m) keep(rest | 1 << here | 2 << there, profit - 2 * w, here, cell);
                    } else if (left == 0 || up == 0) {
                        if (i < n) keep(rest | (left | up) << here, profit - w, here, cell);
                        if (j < m) keep(rest | (left | up) << there, profit - w, here, cell);
                    } else if (left == 1 && up == 2) {
                        if (rest == 0) answer = Math.max(answer, profit);
                    } else if (left == 2 && up == 1) {
                        keep(rest, profit, here, cell);
                    } else {
                        // two left ends or two right ends: the partner of the inner one changes its side
                        int turn = left == 1 ? 2 : -2, at = left == 1 ? there : here, open = 1;
                        while (open > 0) {
                            at += turn;
                            int end = rest >> at & 3;
                            if (end > 0) open += end == left ? 1 : -1;
                        }
                        keep(rest ^ 3 << at, profit, here, cell);
                    }
                }
                for (int s = 0; s < nextSize; s++) slot[nextStates[s]] = -1;
                int[] t = states;
                states = nextStates;  // viz: point
                nextStates = t;
                long[] b = best;
                best = nextBest;
                nextBest = b;
                size = nextSize;
            }
            for (int s = 0; s < size; s++) states[s] <<= 2;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long w = in.nextLong();
        long[][] value = new long[n][m];
        for (long[] row : value) for (int j = 0; j < m; j++) row[j] = in.nextLong();
        System.out.println(bestLoop(n, m, w, value));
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
