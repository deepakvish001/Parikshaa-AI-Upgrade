import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(next());
        int bestI = 0, best = 0;
        long bestAbs = -1;
        for (int i = 0; i < n; i++) {
            int x = Integer.parseInt(next());
            // Widen BEFORE abs: Math.abs((long) x). Math.abs(x) on an int returns
            // Integer.MIN_VALUE for Integer.MIN_VALUE, a negative "absolute value".
            long a = Math.abs((long) x);                                       // viz: look
            if (a > bestAbs) {
                bestI = i + 1; best = x; bestAbs = a;                          // viz: better
            }
        }
        System.out.println(bestI + " " + best + " " + bestAbs);
    }
}
