import java.io.*;
import java.util.*;

public class Main {
    // Return {lonely bookings, two-way pairs}.
    static int[] oneWayBookings(int n, int[] src, int[] dst) {
        long[] booked = new long[n];
        for (int i = 0; i < n; i++) booked[i] = ((long) src[i] << 30) | dst[i];
        Arrays.sort(booked);
        long[] both = new long[n];
        int size = 0, lonely = 0;
        for (int i = 0; i < n; i++) {
            long a = src[i], b = dst[i];
            boolean back = Arrays.binarySearch(booked, (b << 30) | a) >= 0;  // viz: look
            if (back) both[size++] = (Math.min(a, b) << 30) | Math.max(a, b);
            else lonely++;
        }
        Arrays.sort(both, 0, size);
        int pairs = 0;
        for (int i = 0; i < size; i++)
            if (i == 0 || both[i] != both[i - 1]) pairs++;
        return new int[] {lonely, pairs};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] src = new int[n], dst = new int[n];
        for (int i = 0; i < n; i++) {
            src[i] = in.nextInt();
            dst[i] = in.nextInt();
        }
        int[] answer = oneWayBookings(n, src, dst);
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
