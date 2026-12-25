import java.io.*;
import java.util.*;

public class Main {
    static int releaseDay(int n, long[] cap, long[] hours, int[][] before) {
        int[] need = new int[n];
        for (int[] e : before) need[e[1] - 1] |= 1 << (e[0] - 1);
        int[] days = new int[1 << n];
        long[] spent = new long[1 << n];
        java.util.Arrays.fill(days, 1000000000);
        days[0] = 0;
        for (int mask = 0; mask < (1 << n); mask++) {
            int day = days[mask];
            long used = spent[mask];
            if (day == 1000000000) continue;
            for (int i = 0; i < n; i++) {
                if ((mask >> i & 1) != 0 || (need[i] & mask) != need[i]) continue;
                int d = day;
                long u = used + hours[i];
                if (u > cap[day % 7]) {
                    d = day + 1;
                    while (cap[d % 7] < hours[i]) d++;
                    u = hours[i];
                }
                int next = mask | (1 << i);
                if (d < days[next] || (d == days[next] && u < spent[next])) { days[next] = d; spent[next] = u; }  // viz: add
            }
        }
        return days[(1 << n) - 1] + 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] cap = new long[7];
        long[] hours = new long[n];
        for (int i = 0; i < 7; i++) cap[i] = in.nextLong();
        for (int i = 0; i < n; i++) hours[i] = in.nextLong();
        int[][] before = new int[m][2];
        for (int j = 0; j < m; j++) {
            before[j][0] = in.nextInt();
            before[j][1] = in.nextInt();
        }
        System.out.println(releaseDay(n, cap, hours, before));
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
