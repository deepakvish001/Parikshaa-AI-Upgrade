import java.io.*;
import java.util.*;

public class Main {

    // Booking i pairs assistant a[i] with customer c[i]. Return a slot (1..d) for each booking.
    static int[] assignSlots(int n, int d, int[] a, int[] c) {
        // TODO: your code here
        return new int[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int d = in.nextInt();
        int[] a = new int[n * d], c = new int[n * d];
        for (int i = 0; i < n * d; i++) {
            a[i] = in.nextInt();
            c[i] = in.nextInt();
        }
        // solve and print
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
