import java.io.*;
import java.util.*;

public class Main {
    // Wrong: keeps the weights and the total walk in int. A house with 10^5 people 10^9 metres
    // away already gives 10^14, and the total weight of 40000 houses can pass 2^31 too. The sums
    // wrap around, so both the chosen point and the printed total can be wrong.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        int[][] h = new int[n][2];
        int W = 0;
        for (int i = 0; i < n; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            h[i][0] = Integer.parseInt(st.nextToken());
            h[i][1] = Integer.parseInt(st.nextToken());
            W += h[i][1];
        }
        Arrays.sort(h, (a, b) -> Integer.compare(a[0], b[0]));
        int cum = 0, p = h[n - 1][0];
        for (int i = 0; i < n; i++) {
            cum += h[i][1];
            if (2 * cum >= W) {
                p = h[i][0];
                break;
            }
        }
        int total = 0;
        for (int i = 0; i < n; i++) total += h[i][1] * Math.abs(h[i][0] - p);
        System.out.println(p + " " + total);
    }
}
