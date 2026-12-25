import java.io.*;
import java.util.*;

public class Main {
    // bookings[i] is {l, r}. Return {total free, longest free}.
    static int[] freeTime(int start, int end, int[][] bookings) {
        Arrays.sort(bookings, (a, b) -> Integer.compare(a[0], b[0]));
        int total = 0, longest = 0, busyUntil = start;
        for (var booking : bookings) {
            final int l = Math.max(booking[0], start), r = Math.min(booking[1], end);
            if (l >= r) continue;
            if (l > busyUntil) {
                total += l - busyUntil;  // viz: gap
                longest = Math.max(longest, l - busyUntil);
            }
            busyUntil = Math.max(busyUntil, r);  // viz: stretch
        }
        total += end - busyUntil;
        longest = Math.max(longest, end - busyUntil);  // viz: tail
        return new int[] {total, longest};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), start = in.nextInt(), end = in.nextInt();
        int[][] bookings = new int[n][2];
        for (var booking : bookings) {
            booking[0] = in.nextInt();
            booking[1] = in.nextInt();
        }
        int[] answer = freeTime(start, end, bookings);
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
