import java.io.*;
import java.util.*;

public class Main {
    // lots[i] is {kilograms, rupees}. Return the largest earning.
    static long bestValue(int T, int[] speeds, int[][] lots) {
        int m = speeds.length;
        int[] sorted = speeds.clone();
        Arrays.sort(sorted);
        long[] limit = new long[m + 1];  // limit[k]: what k lots can get together
        for (int k = 0; k < m; k++) limit[k + 1] = limit[k] + (long) sorted[m - 1 - k] * T;
        int[][] order = lots.clone();
        Arrays.sort(order, (a, b) -> b[1] - a[1]);
        long[] largest = new long[m + 1];  // the m - 1 largest amounts so far, from large to small
        int many = 0;
        long used = 0, earned = 0;
        for (int[] lot : order) {
            long room = limit[m] - used, before = 0;
            for (int k = 0; k < many; k++) {
                room = Math.min(room, limit[k + 1] - before);
                before += largest[k];
            }
            room = Math.min(room, limit[many + 1] - before);
            long give = Math.min(lot[0], room);
            used += give;
            earned += give * lot[1];  // viz: lot
            int place = many;
            while (place > 0 && largest[place - 1] < give) {
                largest[place] = largest[place - 1];
                place--;
            }
            largest[place] = give;
            if (many < m - 1) many++;
        }
        return earned;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), T = in.nextInt();
        int[] speeds = new int[m];
        int[][] lots = new int[n][2];
        for (int j = 0; j < m; j++) speeds[j] = in.nextInt();
        for (int[] lot : lots) {
            lot[0] = in.nextInt();
            lot[1] = in.nextInt();
        }
        System.out.println(bestValue(T, speeds, lots));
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
