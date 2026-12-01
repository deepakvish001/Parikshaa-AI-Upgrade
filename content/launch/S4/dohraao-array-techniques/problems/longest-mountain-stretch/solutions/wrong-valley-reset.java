import java.io.*;
import java.util.*;

// Mistake: a one-pass scan that, when a new climb starts right after a drop, resets the counts
// but forgets to count that first climbing step. The valley is the start of the new mountain,
// so every mountain that begins at the end of an earlier one comes out 1 reading short.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        long[] h = new long[n];
        for (int i = 0; i < n; i++) h[i] = Long.parseLong(st.nextToken());
        int up = 0, down = 0, best = 0;
        for (int i = 1; i < n; i++) {
            if (h[i] > h[i - 1]) {
                if (down > 0) { up = 0; down = 0; }
                else up++;
            } else if (h[i] < h[i - 1]) {
                if (up > 0) down++;
            } else {
                up = 0;
                down = 0;
            }
            if (up > 0 && down > 0) best = Math.max(best, up + down + 1);
        }
        System.out.println(best);
    }
}
