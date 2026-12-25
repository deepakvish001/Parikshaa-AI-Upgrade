import java.io.*;
import java.util.*;

public class Main {
    // Return the fewest hours until at least n people know.
    static long hoursToTell(long n, long s, long k) {
        long known = s, hours = 0;
        while (known < n && known < k) {
            known *= 2;  // viz: double
            hours++;
        }
        if (known < n) hours += (n - known + k - 1) / k;
        return hours;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            long s = in.nextLong();
            long k = in.nextLong();
            out.append(hoursToTell(n, s, k)).append('\n');
        }
        System.out.print(out);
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
