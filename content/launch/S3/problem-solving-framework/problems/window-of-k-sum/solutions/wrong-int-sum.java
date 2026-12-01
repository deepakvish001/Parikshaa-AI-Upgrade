import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: every value fits in an int, so the sums are int too. 2 values of 2*10^9 already
    // make 4*10^9, and the sum wraps around to a negative number.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(next());
        int k = Integer.parseInt(next());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(next());
        int s = 0;
        for (int i = 0; i < k; i++) s += a[i];
        int best = s;
        int start = 1;
        for (int i = k; i < n; i++) {
            s += a[i] - a[i - k];
            if (s > best) {
                best = s;
                start = i - k + 2;
            }
        }
        System.out.println(best + " " + start);
    }
}
