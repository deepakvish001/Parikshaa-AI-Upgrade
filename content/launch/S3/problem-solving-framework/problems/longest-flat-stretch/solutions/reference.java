import java.io.*;

public class Main {
    // One pass. i == n acts as a wall after the last point, so the last stretch is closed too.
    // Strict > keeps the earliest stretch on a tie.
    static int[] longestFlat(int[] h) {
        int n = h.length;
        int bestLen = 0, bestStart = 0;
        int runStart = 0;
        for (int i = 1; i <= n; i++) {
            if (i == n || h[i] != h[i - 1]) {
                int runLen = i - runStart;                    // viz: close
                if (runLen > bestLen) {
                    bestLen = runLen; bestStart = runStart;   // viz: better
                }
                runStart = i;                                 // viz: open
            }
        }
        return new int[] {bestLen, bestStart + 1};
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        int[] h = new int[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            h[i] = (int) in.nval;
        }
        int[] ans = longestFlat(h);
        System.out.println(ans[0] + " " + ans[1]);
    }
}
