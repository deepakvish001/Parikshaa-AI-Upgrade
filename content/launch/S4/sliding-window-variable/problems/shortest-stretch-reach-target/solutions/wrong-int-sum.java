import java.io.*;
import java.util.*;

// Mistake: keeps the window total in an int. Three days of 10^9 make 3 * 10^9, which wraps
// around to a negative number, so the window never seems to reach a big target.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        long S = Long.parseLong(st.nextToken());
        int[] a = new int[n];
        st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(st.nextToken());
        int best = n + 1, l = 0;
        int total = 0;
        for (int r = 0; r < n; r++) {
            total += a[r];
            while (total >= S) {
                best = Math.min(best, r - l + 1);
                total -= a[l];
                l++;
            }
        }
        System.out.println(best == n + 1 ? 0 : best);
    }
}
