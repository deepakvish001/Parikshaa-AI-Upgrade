import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: both tests are right, but they are asked in the wrong order. Every subarray is
    // also a subsequence, so a block like b = 8 2 9 inside a = 5 8 2 9 2 7 passes the first
    // test and prints SUBSEQUENCE; the statement asks for SUBARRAY whenever b is a block.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(next());
        StringBuilder out = new StringBuilder();
        for (int tc = 0; tc < t; tc++) {
            int n = Integer.parseInt(next()), m = Integer.parseInt(next());
            int[] a = new int[n], b = new int[m];
            for (int i = 0; i < n; i++) a[i] = Integer.parseInt(next());
            for (int i = 0; i < m; i++) b[i] = Integer.parseInt(next());
            int j = 0;
            for (int x : a) if (j < m && x == b[j]) j++;
            boolean isSub = false;
            for (int i = 0; i + m <= n && !isSub; i++) {
                int k = 0;
                while (k < m && a[i + k] == b[k]) k++;
                if (k == m) isSub = true;
            }
            if (j == m) out.append("SUBSEQUENCE\n");
            else if (isSub) out.append("SUBARRAY\n");
            else out.append("NEITHER\n");
        }
        System.out.print(out);
    }
}
