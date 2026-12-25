import java.io.*;
import java.util.*;

public class Main {
    // Return the fewest sheets that spell target, or -1.
    static int minSheets(String target, String[] sheets) {
        int m = target.length();
        int full = (1 << m) - 1, far = m + 1;
        int[][] letters = new int[sheets.length][26];
        for (int s = 0; s < sheets.length; s++)
            for (char c : sheets[s].toCharArray()) letters[s][c - 'a']++;
        int[] best = new int[full + 1];
        Arrays.fill(best, far);
        best[0] = 0;
        for (int mask = 0; mask < full; mask++) {
            if (best[mask] >= far) continue;
            int first = Integer.numberOfTrailingZeros(~mask);
            for (int[] sheet : letters) {
                if (sheet[target.charAt(first) - 'a'] == 0) continue;
                int[] left = sheet.clone();
                int after = mask;
                for (int i = first; i < m; i++) {
                    int c = target.charAt(i) - 'a';
                    if ((after >> i & 1) == 0 && left[c] > 0) {
                        after |= 1 << i;
                        left[c]--;
                    }
                }
                best[after] = Math.min(best[after], best[mask] + 1);  // viz: peel
            }
        }
        return best[full] < far ? best[full] : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String target = in.next();
        int n = in.nextInt();
        String[] sheets = new String[n];
        for (int i = 0; i < n; i++) sheets[i] = in.next();
        System.out.println(minSheets(target, sheets));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
