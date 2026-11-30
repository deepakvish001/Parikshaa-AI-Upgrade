import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        final int MAXID = 1000000;
        // 1 counting array for the whole run; each case sets back to 0 only the slots it used.
        int[] cnt = new int[MAXID + 1];
        int t = nextInt(in);
        StringBuilder out = new StringBuilder();
        int[] votes = new int[16];
        while (t-- > 0) {
            int n = nextInt(in);
            if (votes.length < n) votes = new int[n];
            int bestId = 0, bestCnt = 0;
            for (int i = 0; i < n; i++) {
                int v = nextInt(in);
                votes[i] = v;
                cnt[v]++;
                int c = cnt[v];                                                // viz: count
                if (c > bestCnt || (c == bestCnt && v < bestId)) {
                    bestId = v;
                    bestCnt = c;
                }
            }
            out.append(bestId).append(' ').append(bestCnt).append('\n');       // viz: answer
            for (int i = 0; i < n; i++) cnt[votes[i]] = 0;                     // viz: clear
        }
        System.out.print(out);
    }

    private static int nextInt(DataInputStream in) throws IOException {
        int c = in.read();
        while (c < '0') c = in.read();
        int r = 0;
        while (c >= '0') {
            r = r * 10 + (c - '0');
            c = in.read();
        }
        return r;
    }
}
