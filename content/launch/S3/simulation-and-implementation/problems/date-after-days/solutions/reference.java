import java.io.*;
import java.util.*;

public class Main {
    static final String[] NAMES = {"Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"};
    static final int[] MONTH = {0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
    static final long CYCLE = 146097;

    static boolean isLeap(long y) { return y % 4 == 0 && (y % 100 != 0 || y % 400 == 0); }
    static int monthLen(int m, long y) { return (m == 2 && isLeap(y)) ? 29 : MONTH[m]; }
    static int yearLen(long y) { return isLeap(y) ? 366 : 365; }

    // Days from 1 January 1900 to 1 January of year y.
    static long daysBeforeYear(long y) {
        long p = y - 1;
        long leaps = (p / 4 - p / 100 + p / 400) - (1899 / 4 - 1899 / 100 + 1899 / 400);
        return 365 * (y - 1900) + leaps;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int q = Integer.parseInt(st.nextToken());
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < q; t++) {
            st = new StringTokenizer(br.readLine());
            long day = Long.parseLong(st.nextToken());
            int mon = Integer.parseInt(st.nextToken());
            long y = Long.parseLong(st.nextToken());
            long d = Long.parseLong(st.nextToken());
            long off = day - 1;
            for (int m = 1; m < mon; m++) off += monthLen(m, y);
            int wd = (int) ((daysBeforeYear(y) + off + d) % 7);
            long rest = off + d;
            y += 400 * (rest / CYCLE);
            rest %= CYCLE;                                                     // viz: jump
            while (rest >= yearLen(y)) {
                rest -= yearLen(y);
                y++;                                                           // viz: year
            }
            int m = 1;
            while (rest >= monthLen(m, y)) {
                rest -= monthLen(m, y);
                m++;                                                           // viz: month
            }
            out.append(rest + 1).append(' ').append(m).append(' ').append(y).append(' ').append(NAMES[wd]).append('\n');  // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
