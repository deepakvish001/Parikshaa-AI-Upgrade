import java.io.*;
import java.util.*;

// Mistake: keeps the window total in an int. Three days of 10^9 already make 3 * 10^9, which
// wraps around to a negative number, so an over-budget window looks cheap and is never shrunk.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        long S = Long.parseLong(st.nextToken());
        int[] c = new int[n];
        st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) c[i] = Integer.parseInt(st.nextToken());
        int best = 0, l = 0;
        int total = 0;
        for (int r = 0; r < n; r++) {
            total += c[r];
            while (total > S) {
                total -= c[l];
                l++;
            }
            best = Math.max(best, r - l + 1);
        }
        System.out.println(best);
    }
}
