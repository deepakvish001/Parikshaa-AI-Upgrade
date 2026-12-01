import java.io.*;
import java.util.*;

public class Main {
    // Wrong on purpose: the difference array treats the end as exclusive, diff[end] -= 1, the
    // usual half-open habit. The statement says the end minute is part of the event, so every
    // event loses its last minute, and 2 events that share only that minute do not clash.
    static final int DAY = 1440, MAXH = 1000;

    static int minuteOf(String t) {
        return Integer.parseInt(t.substring(0, 2)) * 60 + Integer.parseInt(t.substring(3, 5));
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
            if (s <= e) { diffs[h][s]++; diffs[h][e]--; }
            else { diffs[h][s]++; diffs[h][DAY]--; diffs[h][0]++; diffs[h][e]--; }
        }
        StringBuilder blocks = new StringBuilder();
        int count = 0, bestHall = 0, bestBusy = -1;
        int[] cnt = new int[DAY];
        for (int h = 1; h <= MAXH; h++) {
            if (diffs[h] == null) continue;
            int run = 0, busy = 0;
            for (int m = 0; m < DAY; m++) { run += diffs[h][m]; cnt[m] = run; if (run > 0) busy++; }
            for (int m = 0; m < DAY; m++) {
                if (cnt[m] < 2) continue;
                int first = m;
                while (m + 1 < DAY && cnt[m + 1] >= 2) m++;
                blocks.append(h).append(' ').append(String.format("%02d:%02d %02d:%02d", first / 60, first % 60, m / 60, m % 60)).append('\n');
                count++;
            }
            if (busy > bestBusy) { bestHall = h; bestBusy = busy; }
        }
        System.out.print(count + "\n" + blocks + bestHall + " " + bestBusy + "\n");
    }
}
