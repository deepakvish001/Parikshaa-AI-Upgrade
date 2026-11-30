import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int D = in.nextInt(), n = in.nextInt();
        int[] L = new int[n], R = new int[n];
        // Layer 1: a difference array of the bookings. d[D + 1] catches a booking that ends on day D.
        int[] d = new int[D + 2];
        for (int k = 0; k < n; k++) {
            L[k] = in.nextInt();
            R[k] = in.nextInt();
            d[L[k]] += 1;
            d[R[k] + 1] -= 1;
        }
        // Layer 2: 1 pass over the days. c[day] = bookings that cover the day; booked counts the days
        // with c >= 1; one[day] = days 1..day with c == 1 (only 1 booking holds them).
        int[] c = new int[D + 1], one = new int[D + 1];
        int booked = 0;
        for (int day = 1; day <= D; day++) {
            c[day] = c[day - 1] + d[day];
            if (c[day] > 0) booked++;
            one[day] = one[day - 1] + (c[day] == 1 ? 1 : 0);   // viz: day
        }
        // Cancelling booking k frees exactly its days with c == 1. Cancel the one that frees the fewest.
        int least = D + 1;
        for (int k = 0; k < n; k++) {
            int l = L[k], r = R[k];
            int lost = one[r] - one[l - 1];
            least = Math.min(least, lost);   // viz: booking
        }
        System.out.println(booked - least);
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
