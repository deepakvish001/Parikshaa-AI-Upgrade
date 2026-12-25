import java.io.*;
import java.util.*;

public class Main {
    // p[i] is the patient in bed i + 1. Return the fewest porter trips.
    static int fewestPorterTrips(int n, int[] p) {
        if (n % 2 == 1) return 0;
        int trips = 0;
        for (int i = 0; i < n; i += 2) {
            trips += 1 - p[i] % 2;  // viz: bed
        }
        return trips;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        System.out.println(fewestPorterTrips(n, p));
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
