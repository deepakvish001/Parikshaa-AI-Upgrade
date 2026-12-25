import java.io.*;
import java.util.*;

public class Main {
    // a has the students of the n wings. Return {rooms, empty beds}.
    static long[] roomsNeeded(int n, long k, long[] a) {
        long rooms = 0;
        long students = 0;
        for (int i = 0; i < n; i++) {
            rooms += (a[i] + k - 1) / k;  // viz: wing
            students += a[i];
        }
        return new long[] {rooms, rooms * k - students};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        long[] answer = roomsNeeded(n, k, a);
        System.out.println(answer[0] + " " + answer[1]);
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
