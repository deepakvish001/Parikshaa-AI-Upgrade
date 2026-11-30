import java.io.*;
import java.util.*;

public class Main {
    static int n, half;
    static long[] r, suffixSum;
    static long bestDiff, bestWays;

    static void record(long diff) {
        if (bestDiff < 0 || diff < bestDiff) {
            bestDiff = diff;
            bestWays = 1;
        } else if (diff == bestDiff) {
            bestWays++;
        }
    }

    // Players 0..i-1 are placed. sizeA/sumA and sizeB/sumB describe the two teams so far.
    static void go(int i, int sizeA, long sumA, int sizeB, long sumB) {
        // Pruning: a full team takes nobody else, so every player left goes to the other team.
        if (sizeA == half) {
            long diff = Math.abs(sumA - (sumB + suffixSum[i]));
            record(diff);  // viz: full
            return;
        }
        if (sizeB == half) {
            long diff = Math.abs(sumA + suffixSum[i] - sumB);
            record(diff);  // viz: full
            return;
        }
        go(i + 1, sizeA + 1, sumA + r[i], sizeB, sumB);  // player i joins team A
        go(i + 1, sizeA, sumA, sizeB + 1, sumB + r[i]);  // player i joins team B
    }

    static long[] splitTeams(long[] ratings) {
        r = ratings;
        n = r.length;
        half = n / 2;
        suffixSum = new long[n + 1];
        for (int i = n - 1; i >= 0; i--) suffixSum[i] = suffixSum[i + 1] + r[i];
        bestDiff = -1;
        bestWays = 0;
        // The first player (index 0) is always in team A, so each split is counted once, not twice.
        go(1, 1, r[0], 0, 0);
        return new long[] {bestDiff, bestWays};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int cnt = in.nextInt();
        long[] ratings = new long[cnt];
        for (int i = 0; i < cnt; i++) ratings[i] = in.nextLong();
        long[] res = splitTeams(ratings);
        System.out.println(res[0] + " " + res[1]);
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
