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

    // x reaches 10^18, so it is a long (Integer.parseInt would throw).
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int q = Integer.parseInt(next());
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            long x = Long.parseLong(next());
            long last = x == 0 ? 0 : 1 + (x - 1) % 9;
            long y = x;
            int steps = 0;
            while (y >= 10) {
                y = digitSum(y);
                steps++;                                                       // viz: step
            }
            out.append(steps).append(' ').append(last).append('\n');           // viz: answer
        }
        System.out.print(out);
    }
}
