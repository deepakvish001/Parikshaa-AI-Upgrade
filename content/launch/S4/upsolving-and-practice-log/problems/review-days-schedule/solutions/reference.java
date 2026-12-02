import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        // A mistake made on day x comes back on days x + 1, x + 3, x + 7 and x + 21: 4 reviews each.
        // The largest day is 10^9 + 21, which still fits in an int.
        int[] days = new int[4 * m];
        for (int k = 0; k < m; k++) {
            int x = in.nextInt();
            days[4 * k] = x + 1; days[4 * k + 1] = x + 3; days[4 * k + 2] = x + 7; days[4 * k + 3] = x + 21;
        }
        Arrays.sort(days);  // viz: sorted
        // After sorting, equal days stand next to each other: count each run of equal days.
        StringBuilder body = new StringBuilder();
        int lines = 0;
        int day = days[0], cnt = 1;
        for (int i = 1; i < days.length; i++) {
            if (days[i] == day) {
                cnt++;  // viz: same
            } else {
                body.append(day).append(' ').append(cnt).append('\n');
                lines++;
                day = days[i]; cnt = 1;  // viz: new
            }
        }
        body.append(day).append(' ').append(cnt).append('\n');
        lines++;
        System.out.print(lines + "\n" + body);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
