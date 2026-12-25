import java.io.*;
import java.util.*;

public class Main {
    // Return {charging stops, rides done, charge left}.
    static int[] runShift(int B, int R, int[] d) {
        int charge = B, stops = 0, done = 0;
        for (int x : d) {
            if (x > B - R) continue;  // viz: skip
            if (charge - x <= R) {
                stops++; charge = B;  // viz: fill
            }
            charge -= x; done++;  // viz: ride
        }
        return new int[] {stops, done, charge};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), B = in.nextInt(), R = in.nextInt();
        int[] d = new int[n];
        for (int i = 0; i < n; i++) d[i] = in.nextInt();
        int[] a = runShift(B, R, d);
        System.out.println(a[0] + " " + a[1] + " " + a[2]);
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
