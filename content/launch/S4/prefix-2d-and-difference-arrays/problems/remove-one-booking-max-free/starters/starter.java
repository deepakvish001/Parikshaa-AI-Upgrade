import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int D = in.nextInt(), n = in.nextInt();
        int[] L = new int[n], R = new int[n];   // booking k covers days L[k]..R[k]
        for (int k = 0; k < n; k++) {
            L[k] = in.nextInt();
            R[k] = in.nextInt();
        }
        // TODO: count how many bookings cover each day
        // TODO: find the booking whose cancel frees the fewest days
        int best = 0;   // TODO: the most days that stay booked
        System.out.println(best);
    }
}

// Reads numbers fast. You only call in.nextInt().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
