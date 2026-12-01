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
        int t = Integer.parseInt(next());
        // 1 array for all tests, sized for the largest n. Values above n are never stored.
        boolean[] seen = new boolean[200001];
        StringBuilder out = new StringBuilder();
        for (int tc = 0; tc < t; tc++) {
            int n = Integer.parseInt(next());
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = Integer.parseInt(next());
            boolean ok = true;
            for (int i = 0; i < n; i++) {
                int v = a[i];
                if (v > n || seen[v]) {
                    ok = false;
                    break;
                }
                seen[v] = true;                                                // viz: mark
            }
            // Clear only cells 1..n, not all 200001 of them.
            for (int v = 1; v <= n; v++) seen[v] = false;
            out.append(ok ? "YES" : "NO").append('\n');                        // viz: verdict
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
