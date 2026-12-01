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
        StringBuilder out = new StringBuilder();
        for (int tc = 0; tc < t; tc++) {
            int n = Integer.parseInt(next()), m = Integer.parseInt(next());
            int[] a = new int[n], b = new int[m];
            for (int i = 0; i < n; i++) a[i] = Integer.parseInt(next());
            for (int i = 0; i < m; i++) b[i] = Integer.parseInt(next());
            // Codes are compared with ==, which is right for int; for Integer objects it would not be.
            boolean isSub = false;
            for (int i = 0; i + m <= n && !isSub; i++) {
                int k = 0;
                while (k < m && a[i + k] == b[k]) k++;
                if (k == m) {
                    isSub = true;                                              // viz: found
                }
            }
            int j = 0;
            if (!isSub) {
                for (int x : a) {
                    if (j < m && x == b[j]) {
                        j++;                                                   // viz: take
                    }
                }
            }
            String ans = isSub ? "SUBARRAY" : (j == m ? "SUBSEQUENCE" : "NEITHER");
            out.append(ans).append('\n');                                      // viz: verdict
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
