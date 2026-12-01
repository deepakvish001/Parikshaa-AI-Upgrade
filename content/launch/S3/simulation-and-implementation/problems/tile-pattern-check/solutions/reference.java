import java.io.*;
import java.util.*;

public class Main {
    static char[][] g;
    static int[] ci, cj;
    static char[] cv;
    static int cells;

    // Every stencil cell that is not '?' must equal the tile under it; stop at the first mismatch.
    static boolean fits(int top, int left) {
        for (int t = 0; t < cells; t++)
            if (g[top + ci[t]][left + cj[t]] != cv[t]) return false;
        return true;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), m = Integer.parseInt(st.nextToken());
        int k = Integer.parseInt(st.nextToken());
        g = new char[n][];
        for (int r = 0; r < n; r++) g[r] = br.readLine().trim().toCharArray();
        ci = new int[k * k];
        cj = new int[k * k];
        cv = new char[k * k];
        for (int i = 0; i < k; i++) {
            char[] row = br.readLine().trim().toCharArray();
            for (int j = 0; j < k; j++)
                if (row[j] != '?') {
                    ci[cells] = i;
                    cj[cells] = j;
                    cv[cells++] = row[j];
                }
        }
        long count = 0;
        for (int top = 0; top + k <= n; top++) {
            int here = 0;
            for (int left = 0; left + k <= m; left++)
                if (fits(top, left)) here++;
            count += here;                                                     // viz: top
        }
        System.out.println(count);                                             // viz: done
    }
}
