import java.io.*;
import java.util.*;

public class Main {
    static long cheapestPasses(int[] days, int a, int b, int c) {
        int n = days.length;
        long[] money = new long[n + 1];
        int week = 0, month = 0;
        for (int i = 0; i < n; i++) {
            while (days[week] <= days[i] - 7) week++;
            while (days[month] <= days[i] - 30) month++;
            money[i + 1] = Math.min(money[i] + a, Math.min(money[week] + b, money[month] + c));  // viz: day
        }
        return money[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int a = in.nextInt(), b = in.nextInt(), c = in.nextInt();
        int[] days = new int[n];
        for (int i = 0; i < n; i++) days[i] = in.nextInt();
        System.out.println(cheapestPasses(days, a, b, c));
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
