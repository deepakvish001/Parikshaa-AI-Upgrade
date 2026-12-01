import java.io.*;

public class Main {
    // Bug: uses >= when comparing with the best, so a later stretch of the same length
    // replaces an earlier one: for 4 4 1 7 7 5 it prints "2 4" instead of "2 1".
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        int[] h = new int[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            h[i] = (int) in.nval;
        }
        int bestLen = 0, bestStart = 0, runStart = 0;
        for (int i = 1; i <= n; i++) {
            if (i == n || h[i] != h[i - 1]) {
                if (i - runStart >= bestLen) {
                    bestLen = i - runStart;
                    bestStart = runStart;
                }
                runStart = i;
            }
        }
        System.out.println(bestLen + " " + (bestStart + 1));
    }
}
