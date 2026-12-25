import java.io.*;
import java.util.*;

public class Main {
    // p: price a metre of the long fence, q: of each short side. Return {area, x}.
    static long[] bestPlot(long money, long p, long q) {
        long side = 2 * q, middle = money / (2 * p);
        long low = Math.max(1L, middle - side - 2);
        long high = money < side ? 0 : Math.min((money - side) / p, middle + side + 2);
        long best = 0, at = 0;
        for (long x = low; x <= high; x++) {
            long area = x * ((money - p * x) / side);
            if (area > best) {  // viz: try
                best = area;
                at = x;
            }
        }
        return new long[] {best, at};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) {
            long money = in.nextLong();
            long p = in.nextLong();
            long q = in.nextLong();
            long[] answer = bestPlot(money, p, q);
            System.out.println(answer[0] + " " + answer[1]);
        }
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
