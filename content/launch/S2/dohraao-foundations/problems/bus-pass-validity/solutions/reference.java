import java.io.*;
import java.util.*;

public class Main {
    static final int[] DAYS = {0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
    static int[] yearStart = new int[101];  // yearStart[k] = days before 1 January of year 2000 + k

    static boolean isLeap(int y) { return (y % 4 == 0 && y % 100 != 0) || y % 400 == 0; }

    static int daysInMonth(int m, int y) {
        if (m == 2 && isLeap(y)) return 29;
        return DAYS[m];
    }

    // The position of a date counted from 1 January 2000, which is day 1.
    static int dayNumber(int d, int m, int y) {
        int total = yearStart[y - 2000];
        for (int month = 1; month < m; month++) total += daysInMonth(month, y);
        return total + d;
    }

    // "DD-MM-YYYY" -> {day, month, year}, cut by fixed positions (substring takes start and end).
    static int[] parseDate(String text) {
        return new int[] {Integer.parseInt(text.substring(0, 2)), Integer.parseInt(text.substring(3, 5)), Integer.parseInt(text.substring(6, 10))};
    }

    public static void main(String[] args) throws IOException {
        for (int k = 1; k <= 100; k++) yearStart[k] = yearStart[k - 1] + (isLeap(2000 + k - 1) ? 366 : 365);
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int[] a = parseDate(in.next());
            int[] b = parseDate(in.next());
            int issueDay = dayNumber(a[0], a[1], a[2]);  // viz: issue
            int todayDay = dayNumber(b[0], b[1], b[2]);  // viz: today
            int gap = todayDay - issueDay;
            String verdict = gap <= 30 ? "VALID" : "EXPIRED";
            out.append(verdict).append('\n');  // viz: verdict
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
