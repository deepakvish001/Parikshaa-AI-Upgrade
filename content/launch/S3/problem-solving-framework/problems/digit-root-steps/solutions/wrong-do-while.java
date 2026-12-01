import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    static long digitSum(long v) {
        long s = 0;
        while (v > 0) {
            s += v % 10;
            v /= 10;
        }
        return s;
    }

    // Bug: a do-while loop always makes at least 1 step. A number that already has 1 digit
    // needs 0 steps, but this prints 1 (on sample 1: "1 7" for 7 and "1 0" for 0).
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int q = Integer.parseInt(next());
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            long x = Long.parseLong(next());
            long last = x == 0 ? 0 : 1 + (x - 1) % 9;
            long y = x;
            int steps = 0;
            do {
                y = digitSum(y);
                steps++;
            } while (y >= 10);
            out.append(steps).append(' ').append(last).append('\n');
        }
        System.out.print(out);
    }
}
