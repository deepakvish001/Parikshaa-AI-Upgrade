import java.io.*;
import java.util.*;

// Tempting: "the rule breaks on 2 copies of a middle token, like 8 = 4 + 4", so it only tries
// the amounts 2 * c[i]. For tokens 1 5 6 9 it prints 12, but 11 = 5 + 6 already fails.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int m = Integer.parseInt(st.nextToken());
        st = new StringTokenizer(br.readLine());
        int[] c = new int[m];
        for (int i = 0; i < m; i++) c[i] = Integer.parseInt(st.nextToken());
        int far = 2 * c[m - 1] + 1;
        int[] best = new int[far];
        for (int x = 1; x < far; x++) {
            best[x] = Integer.MAX_VALUE;
            for (int v : c) if (v <= x) best[x] = Math.min(best[x], best[x - v] + 1);
        }
        for (int i = 0; i < m; i++) {
            int x = 2 * c[i], left = x, used = 0;
            for (int j = m - 1; j >= 0; j--) {
                used += left / c[j];
                left %= c[j];
            }
            if (used > best[x]) {
                System.out.println(x);
                return;
            }
        }
        System.out.println(-1);
    }
}
