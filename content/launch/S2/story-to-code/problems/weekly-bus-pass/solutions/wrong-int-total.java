import java.io.*;
import java.util.*;

public class Main {
    // Wrong: keeps the prices, the week's ticket cost and the total in int,
    // so c * trips and the running total overflow once they pass about 2.1 * 10^9.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int c = Integer.parseInt(st.nextToken()), p = Integer.parseInt(st.nextToken());
        st = new StringTokenizer(br.readLine());
        int[] trips = new int[n];
        for (int i = 0; i < n; i++) trips[i] = Integer.parseInt(st.nextToken());
        int total = 0, passes = 0;
        for (int start = 0; start < n; start += 7) {
            int wt = 0;
            for (int i = start; i < Math.min(start + 7, n); i++) wt += trips[i];
            int ticket = c * wt;
            if (p < ticket) {
                total += p;
                passes++;
            } else {
                total += ticket;
            }
        }
        System.out.println(total + " " + passes);
    }
}
