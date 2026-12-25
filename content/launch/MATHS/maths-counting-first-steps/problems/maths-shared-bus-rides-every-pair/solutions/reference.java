import java.io.*;
import java.util.*;

public class Main {
    // rides[0..len-1] are the bus numbers of all students' lists. Return the sum over pairs.
    static long sharedRides(int b, int[] rides, int len) {
        int[] riders = new int[b + 1];
        long total = 0;
        for (int i = 0; i < len; i++) {
            total += riders[rides[i]];  // viz: ride
            riders[rides[i]]++;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), b = in.nextInt();
        int[] rides = new int[100000];
        int len = 0;
        for (int i = 0; i < n; i++) {
            int t = in.nextInt();
            while (t-- > 0) rides[len++] = in.nextInt();
        }
        System.out.println(sharedRides(b, rides, len));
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
