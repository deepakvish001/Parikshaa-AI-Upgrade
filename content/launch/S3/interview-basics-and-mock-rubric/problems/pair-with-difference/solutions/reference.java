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
        long k = Long.parseLong(next());
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = Long.parseLong(next());
        Arrays.sort(a);
        // Group equal balances. long: vals[i] + k reaches 4 * 10^9.
        long[] vals = new long[n];
        long[] cnts = new long[n];
        int g = 0;
        for (long x : a) {
            if (g > 0 && vals[g - 1] == x) cnts[g - 1]++;
            else {
                vals[g] = x;
                cnts[g] = 1;
                g++;
            }
        }
        long ans = 0;
        int j = 0;
        for (int i = 0; i < g; i++) {
            long c = cnts[i], add;
            if (k == 0) {
                add = c * (c - 1) / 2;
            } else {
                long target = vals[i] + k;
                while (j < g && vals[j] < target) j++;
                add = (j < g && vals[j] == target) ? c * cnts[j] : 0;
            }
            ans += add;                                                        // viz: group
        }
        StringBuilder out = new StringBuilder();
        out.append(ans).append('\n');                                         // viz: answer
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
