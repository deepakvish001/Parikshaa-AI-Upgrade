import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: every a_i fits in an int, so everything is kept in int. But the total of
    // 3 counts of 10^9 is already 3 * 10^9 > 2147483647: it wraps, and so do days and final.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(next());
        int total = 0, low = Integer.MAX_VALUE;
        for (int i = 1; i <= n; i++) {
            int x = Integer.parseInt(next());
            total += x;
            if (x < low) low = x;
        }
        int days = total - n * low;
        int fin = low + days;
        System.out.println(days + " " + fin);
    }
}
