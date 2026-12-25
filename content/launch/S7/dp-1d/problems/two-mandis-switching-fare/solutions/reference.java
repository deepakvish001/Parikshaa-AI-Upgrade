import java.io.*;
import java.util.*;

public class Main {
    static long bestEarning(int[] river, int[] station, int f) {
        long atRiver = river[0], atStation = station[0];
        for (int i = 1; i < river.length; i++) {
            long a = river[i] + Math.max(atRiver, atStation - f);
            long b = station[i] + Math.max(atStation, atRiver - f);
            atRiver = a;
            atStation = b;  // viz: day
        }
        return Math.max(atRiver, atStation);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int f = in.nextInt();
        int[] river = new int[n];
        int[] station = new int[n];
        for (int i = 0; i < n; i++) river[i] = in.nextInt();
        for (int i = 0; i < n; i++) station[i] = in.nextInt();
        System.out.println(bestEarning(river, station, f));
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
