import java.io.*;
import java.util.*;

public class Main {
    // arrive[i] and need[i] describe traveller i. Return the sum modulo 1000000007.
    static long finishSum(int[] arrive, int[] need) {
        final long M = 1000000007L;
        int n = arrive.length, top = 0;
        long[] values = new long[n];
        long[] widths = new long[n];
        long done = 0, bestSum = 0, total = 0;
        for (int r = 0; r < n; r++) {
            long value = arrive[r] - done;
            done += need[r];
            long width = 1;
            while (top > 0 && values[top - 1] <= value) {
                top--;
                bestSum -= values[top] * widths[top];
                width += widths[top];
            }
            values[top] = value;
            widths[top++] = width;
            bestSum += value * width;
            total = (total + (bestSum + done * (r + 1)) % M) % M;  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] arrive = new int[n], need = new int[n];
        for (int i = 0; i < n; i++) {
            arrive[i] = in.nextInt();
            need[i] = in.nextInt();
        }
        System.out.println(finishSum(arrive, need));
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
