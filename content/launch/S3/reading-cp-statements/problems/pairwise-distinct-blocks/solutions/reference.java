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
        boolean[] seen = new boolean[200001];
        StringBuilder out = new StringBuilder();
        for (int tc = 0; tc < t; tc++) {
            int n = Integer.parseInt(next());
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = Integer.parseInt(next());
            int[] lengths = new int[n];
            int k = 0, start = 0;
            for (int i = 0; i < n; i++) {
                int v = a[i];
                if (seen[v]) {
                    // Clear only the codes of the block that closes, not all 200001 cells.
                    for (int j = start; j < i; j++) seen[a[j]] = false;
                    lengths[k++] = i - start;                                  // viz: cut
                    start = i;
                }
                seen[v] = true;
            }
            for (int j = start; j < n; j++) seen[a[j]] = false;
            lengths[k++] = n - start;
            StringBuilder line = new StringBuilder().append(k).append('\n');
            for (int b = 0; b < k; b++) line.append(lengths[b]).append(b + 1 < k ? ' ' : '\n');
            out.append(line);                                                  // viz: done
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
