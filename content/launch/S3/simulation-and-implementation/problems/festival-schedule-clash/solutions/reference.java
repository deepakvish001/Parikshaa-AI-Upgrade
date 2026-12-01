import java.io.*;
import java.util.*;

public class Main {
    // Checklist: HH:MM is minute 60 * HH + MM; start and end are both inclusive; end < start means
    // the event crosses midnight and covers start..1439 and 0..end; 2+ events on a minute make it a
    // clash minute; a clash block is a maximal run of clash minutes that never wraps past 23:59;
    // blocks are printed by hall, then start; then the hall with the most busy minutes, the
    // smallest on a tie. State: a difference array of 1441 counters per hall.
    static final int DAY = 1440, MAXH = 1000;

    static int minuteOf(String t) {
        return ((t.charAt(0) - '0') * 10 + (t.charAt(1) - '0')) * 60 + (t.charAt(3) - '0') * 10 + (t.charAt(4) - '0');
    }

    static String clockOf(int m) {
        return String.format("%02d:%02d", m / 60, m % 60);
    }

    // Add 1 to every minute from a to b, both inclusive.
    static void cover(int[] diff, int a, int b) {
        diff[a] += 1;
        diff[b + 1] -= 1;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        int[][] diffs = new int[MAXH + 1][];
        for (int i = 0; i < n; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int h = Integer.parseInt(st.nextToken());
            int s = minuteOf(st.nextToken()), e = minuteOf(st.nextToken());
            if (diffs[h] == null) diffs[h] = new int[DAY + 1];
            if (s <= e) cover(diffs[h], s, e);
            else {
                cover(diffs[h], s, DAY - 1);
                cover(diffs[h], 0, e);
            }
        }
        StringBuilder blocks = new StringBuilder();
        int count = 0, bestHall = 0, bestBusy = -1;
        int[] cnt = new int[DAY];
        for (int h = 1; h <= MAXH; h++) {
            if (diffs[h] == null) continue;
            int run = 0, busy = 0;
            for (int m = 0; m < DAY; m++) {
                run += diffs[h][m];
                cnt[m] = run;
                if (run > 0) busy++;
            }
            for (int m = 0; m < DAY; m++) {
                if (cnt[m] < 2) continue;
                int first = m;
                while (m + 1 < DAY && cnt[m + 1] >= 2) m++;
                blocks.append(h).append(' ').append(clockOf(first)).append(' ').append(clockOf(m)).append('\n');   // viz: block
                count++;
            }
            if (busy > bestBusy) {
                bestHall = h;
                bestBusy = busy;                                                                                // viz: busy
            }
        }
        StringBuilder sb = new StringBuilder();
        sb.append(count).append('\n').append(blocks).append(bestHall).append(' ').append(bestBusy).append('\n');
        System.out.print(sb);
    }
}
