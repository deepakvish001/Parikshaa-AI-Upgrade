import java.io.*;

public class Main {
    // The answer is at most n + 1, so only rolls 1..n+1 need a marker.
    static int smallestMissing(int n, int[] rolls) {
        boolean[] seen = new boolean[n + 2];
        for (int r : rolls) {
            if (r <= n + 1) {
                seen[r] = true;          // viz: mark
            }
        }
        int c = 1;                       // viz: start
        while (seen[c]) {
            c++;                         // viz: step
        }
        int ans = c;                     // viz: found
        return ans;
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        int[] rolls = new int[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            rolls[i] = (int) in.nval;
        }
        System.out.println(smallestMissing(n, rolls));
    }
}
