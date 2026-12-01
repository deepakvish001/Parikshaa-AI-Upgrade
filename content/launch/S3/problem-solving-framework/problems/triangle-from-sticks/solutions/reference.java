import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Sort, then walk down from the longest rod and test only 3 neighbours at a time.
    // A length is up to 2*10^9, past Integer.MAX_VALUE for a sum, so the rods are long.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(next());
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = Long.parseLong(next());
        Arrays.sort(a);
        String out = "NO";
        for (int i = n - 1; i >= 2; i--) {
            long x = a[i - 2], y = a[i - 1], z = a[i];
            boolean ok = x + y > z;                                            // viz: check
            if (ok) {
                out = "YES\n" + x + " " + y + " " + z;                         // viz: found
                break;
            }
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.println(out);
        pw.flush();
    }
}
