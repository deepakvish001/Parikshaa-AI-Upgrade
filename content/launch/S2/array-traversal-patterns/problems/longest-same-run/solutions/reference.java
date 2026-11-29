import java.io.*;
import java.util.*;

public class Main {
    static class RunInfo {
        int length;
        int value;

        RunInfo(int length, int value) {
            this.length = length;
            this.value = value;
        }
    }

    // cur is the length of the block that ends at box i. A box equal to the one before
    // makes the block longer; any other box starts a new block of length 1.
    // Comparing at every step means the last block is checked too, and strict > keeps the first block on a tie.
    static RunInfo longestSameRun(int[] a) {
        int n = a.length;
        int bestLen = 1;
        int bestVal = a[0];
        int cur = 1;
        for (int i = 1; i < n; i++) {
            if (a[i] == a[i - 1]) {
                cur++;
            } else {
                cur = 1;
            }
            if (cur > bestLen) {  // viz: step
                bestLen = cur;
                bestVal = a[i];  // viz: record
            }
        }
        return new RunInfo(bestLen, bestVal);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        RunInfo r = longestSameRun(a);
        System.out.println(r.length + " " + r.value);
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
