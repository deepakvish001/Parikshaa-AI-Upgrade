import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the sums are int. Three days of 10^9 already pass 2^31 - 1, and Java wraps to a negative number.
    static int totalProfit(int[] a) {
        int profit = 0;
        for (int i = 0; i < a.length; i++) {
            if (a[i] > 0) profit += a[i];
        }
        return profit;
    }

    static int totalLoss(int[] a) {
        int loss = 0;
        for (int i = 0; i < a.length; i++) {
            if (a[i] < 0) loss += -a[i];
        }
        return loss;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int profit = totalProfit(a);
        int loss = totalLoss(a);
        System.out.println(profit + " " + loss + " " + (profit - loss));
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
