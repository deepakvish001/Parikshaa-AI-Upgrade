import java.io.*;
import java.util.*;

public class Main {
    static final int FREE_DAYS = 14;
    static final int CHEAP_DAYS = 16;  // late days 1..16 are days 15..30 of the loan, at 2 rupees
    static final int[] MONTH_DAYS = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};

    static boolean isLeap(int y) {
        return y % 4 == 0 && (y % 100 != 0 || y % 400 == 0);
    }

    // "DD-MM-YYYY" -> the number of days from 01-01-2000 to this date.
    static int dayNumber(String text) {
        int dd = Integer.parseInt(text.substring(0, 2));
        int mm = Integer.parseInt(text.substring(3, 5));
        int yyyy = Integer.parseInt(text.substring(6, 10));
        int days = 0;
        for (int y = 2000; y < yyyy; y++) days += isLeap(y) ? 366 : 365;
        for (int m = 1; m < mm; m++) {
            days += MONTH_DAYS[m - 1];
            if (m == 2 && isLeap(yyyy)) days += 1;
        }
        return days + dd - 1;
    }

    static int fineFor(int borrowed) {
        int late = borrowed - FREE_DAYS;
        if (late <= 0) return 0;
        int cheap = Math.min(late, CHEAP_DAYS);
        return 2 * cheap + 5 * (late - cheap);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String issue = in.next(), back = in.next();
            // The issue day itself is not a borrowed day: 01-03 to 10-03 is 9 days.
            int borrowed = dayNumber(back) - dayNumber(issue);  // viz: days
            int fine = fineFor(borrowed);
            out.append(fine).append('\n');  // viz: fine
        }
        System.out.print(out);
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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
