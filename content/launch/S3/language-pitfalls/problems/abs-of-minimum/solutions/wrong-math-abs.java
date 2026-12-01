import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: long a = Math.abs(x) takes the absolute value of the INT first and only then widens.
    // Math.abs(Integer.MIN_VALUE) is Integer.MIN_VALUE (-2147483648), so that reading looks like
    // the smallest one and is never chosen.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(next());
        int bestI = 0, best = 0;
        long bestAbs = -1;
        for (int i = 0; i < n; i++) {
            int x = Integer.parseInt(next());
            long a = Math.abs(x);
            if (a > bestAbs) {
                bestI = i + 1; best = x; bestAbs = a;
            }
        }
        System.out.println(bestI + " " + best + " " + bestAbs);
    }
}
