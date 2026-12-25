import java.io.*;
import java.util.*;

public class Main {
    // Return the monitor on duty on each day, 0 on a Sunday.
    static long[] dutyStudents(long n, long w, long[] days) {
        long[] result = new long[days.length];
        for (int i = 0; i < days.length; i++) {
            long day = days[i];
            long sundays = (day + w - 1) / 7;
            long monitor = 0;
            if ((day + w - 1) % 7 != 0) monitor = (day - sundays - 1) % n + 1;
            result[i] = monitor;  // viz: day
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong(), w = in.nextLong();
        int q = in.nextInt();
        long[] days = new long[q];
        for (int i = 0; i < q; i++) days[i] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (long x : dutyStudents(n, w, days)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
