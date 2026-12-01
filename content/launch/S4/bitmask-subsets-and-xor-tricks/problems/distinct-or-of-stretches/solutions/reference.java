import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] all = new int[31 * n];   // every OR found, each one at least once; at most 31 new per day
        int total = 0;
        int[] cur = new int[31], nxt = new int[31];   // the different ORs ending at day r, smallest first
        int curLen = 0;
        for (int r = 0; r < n; r++) {
            int v = a[r];
            int nxtLen = 0;
            nxt[nxtLen++] = v;   // the stretch of day r alone
            all[total++] = v;
            for (int k = 0; k < curLen; k++) {
                int y = cur[k] | v;   // a stretch that ended at day r - 1, now 1 day longer
                if (y == nxt[nxtLen - 1]) continue;
                nxt[nxtLen++] = y;
                if (y != cur[k]) all[total++] = y;   // y == cur[k] is already in all from day r - 1
            }
            int[] t = cur; cur = nxt; nxt = t;
            curLen = nxtLen;   // viz: end
        }
        Arrays.sort(all, 0, total);
        int different = 0;
        for (int k = 0; k < total; k++) if (k == 0 || all[k] != all[k - 1]) different++;
        System.out.println(different);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
