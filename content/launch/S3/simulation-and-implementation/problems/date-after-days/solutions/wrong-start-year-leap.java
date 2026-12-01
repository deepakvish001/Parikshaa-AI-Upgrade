import java.io.*;
import java.util.*;

public class Main {
    static final String[] NAMES = {"Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"};
    static final int[] MONTH = {0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};

    static boolean isLeap(long y) { return y % 4 == 0 && (y % 100 != 0 || y % 400 == 0); }

    // Bug: "is it a leap year?" is worked out once, for the start year, and then used
    // for every year and every February of the walk. The state is not updated when
    // the year changes.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int q = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < q; t++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            long day = Long.parseLong(st.nextToken());
            int mon = Integer.parseInt(st.nextToken());
            long y = Long.parseLong(st.nextToken());
            long d = Long.parseLong(st.nextToken());
            boolean leap = isLeap(y);
            long off = day - 1;
            for (int m = 1; m < mon; m++) off += (m == 2 && leap) ? 29 : MONTH[m];
            long p = y - 1;
            long before = 365 * (y - 1900) + (p / 4 - p / 100 + p / 400) - (1899 / 4 - 1899 / 100 + 1899 / 400);
            int wd = (int) ((before + off + d) % 7);
            long rest = off + d;
            y += 400 * (rest / 146097);
            rest %= 146097;
            while (rest >= (leap ? 366 : 365)) {
                rest -= leap ? 366 : 365;
                y++;
            }
            int m = 1;
            while (rest >= ((m == 2 && leap) ? 29 : MONTH[m])) {
                rest -= (m == 2 && leap) ? 29 : MONTH[m];
                m++;
            }
            out.append(rest + 1).append(' ').append(m).append(' ').append(y).append(' ').append(NAMES[wd]).append('\n');
        }
        System.out.print(out);
    }
}
