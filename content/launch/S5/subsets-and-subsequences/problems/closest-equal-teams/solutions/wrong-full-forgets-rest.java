import java.io.*;
import java.util.*;

public class Main {
    static int n, half;
    static long[] r, suffixSum;
    static long bestDiff = -1, bestWays = 0;

    static void record(long diff) {
        if (bestDiff < 0 || diff < bestDiff) {
            bestDiff = diff;
            bestWays = 1;
        } else if (diff == bestDiff) {
            bestWays++;
        }
    }

    // Wrong: when team A is full it stops, but compares A with team B as it is so far,
    // forgetting that every player not placed yet must join B.
    static void go(int i, int sizeA, long sumA, int sizeB, long sumB) {
        if (sizeA == half) {
            record(Math.abs(sumA - sumB));
            return;
        }
        if (sizeB == half) {
            record(Math.abs(sumA + suffixSum[i] - sumB));
            return;
        }
        go(i + 1, sizeA + 1, sumA + r[i], sizeB, sumB);
        go(i + 1, sizeA, sumA, sizeB + 1, sumB + r[i]);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        r = new long[n];
        for (int i = 0; i < n; i++) r[i] = Long.parseLong(st.nextToken());
        half = n / 2;
        suffixSum = new long[n + 1];
        for (int i = n - 1; i >= 0; i--) suffixSum[i] = suffixSum[i + 1] + r[i];
        go(1, 1, r[0], 0, 0);
        System.out.println(bestDiff + " " + bestWays);
    }
}
