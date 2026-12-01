import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: every length fits in an int (2*10^9 < 2147483647), so the rods are int. But x + y
    // is also an int, and 1500000000 + 1600000000 wraps to a negative number.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(next());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(next());
        Arrays.sort(a);
        String out = "NO";
        for (int i = n - 1; i >= 2; i--) {
            int x = a[i - 2], y = a[i - 1], z = a[i];
            if (x + y > z) {
                out = "YES\n" + x + " " + y + " " + z;
                break;
            }
        }
        System.out.println(out);
    }
}
