import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: best and second start at 0, as if no score could be negative. A negative score is
    // never "more than 0", so on sample 3 (all scores negative) it prints NONE instead of -8 2.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(next());
        long[] a = new long[n];
        for (int k = 0; k < n; k++) a[k] = Long.parseLong(next());
        long best = 0, second = 0;
        for (long x : a) {
            if (x > best) {
                second = best;
                best = x;
            } else if (x < best && x > second) {
                second = x;
            }
        }
        int c2 = 0;
        for (long x : a) if (x == second && second < best) c2++;
        System.out.println(c2 == 0 ? "NONE" : second + " " + c2);
    }
}
