import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the running total and the best in int. 3 days of 10^9 points make 3 * 10^9,
    // which wraps around to a negative number in 32 bits.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), q = Integer.parseInt(st.nextToken());
        int[] best = new int[n + 1];
        int total = 0;
        st = new StringTokenizer(br.readLine());
        for (int i = 1; i <= n; i++) {
            total += Integer.parseInt(st.nextToken());
            best[i] = (i == 1) ? total : Math.max(best[i - 1], total);
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int r = Integer.parseInt(br.readLine().trim());
            out.append(best[r]).append('\n');
        }
        System.out.print(out);
    }
}
