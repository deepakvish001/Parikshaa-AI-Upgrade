import java.io.*;
import java.util.*;

public class Main {
    // Return the largest total pay divided by total minutes.
    static double bestRate(int[] pay, int[] minutes, int hop) {
        int n = pay.length;
        double low = 0, high = 0;
        for (int i = 0; i < n; i++) {
            high = Math.max(high, (double) pay[i] / minutes[i]);  // viz: depot
        }
        double[] total = new double[n];
        int[] window = new int[n];
        for (int it = 0; it < 50; it++) {
            double rate = (low + high) / 2;
            total[0] = pay[0] - rate * minutes[0];
            int head = 0, tail = 1;
            window[0] = 0;
            for (int i = 1; i < n; i++) {
                if (window[head] < i - hop) head++;
                total[i] = total[window[head]] + pay[i] - rate * minutes[i];
                while (tail > head && total[window[tail - 1]] <= total[i]) tail--;
                window[tail++] = i;
            }
            if (total[n - 1] >= 0) low = rate;
            else high = rate;
        }
        return low;  // viz: done
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), hop = in.nextInt();
        int[] pay = new int[n], minutes = new int[n];
        for (int i = 0; i < n; i++) pay[i] = in.nextInt();
        for (int i = 0; i < n; i++) minutes[i] = in.nextInt();
        System.out.println(String.format(java.util.Locale.US, "%.9f", bestRate(pay, minutes, hop)));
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
