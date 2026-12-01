import java.io.*;
import java.util.*;

public class Main {
    static final int[] DAYS = {0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};

    static boolean isLeap(int y) { return (y % 4 == 0 && y % 100 != 0) || y % 400 == 0; }

    static int dayNumber(int d, int m, int y) {
        int total = 0;
        for (int year = 2000; year < y; year++) total += isLeap(year) ? 366 : 365;
        for (int month = 1; month < m; month++) total += (month == 2 && isLeap(y)) ? 29 : DAYS[month];
        return total + d;
    }

    // Wrong: uses gap < 30, so a pass used exactly 30 days after issue is called EXPIRED, but "at most 30" includes 30.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String a = st.nextToken(), b = st.nextToken();
            int gap = dayNumber(Integer.parseInt(b.substring(0, 2)), Integer.parseInt(b.substring(3, 5)), Integer.parseInt(b.substring(6, 10)))
                    - dayNumber(Integer.parseInt(a.substring(0, 2)), Integer.parseInt(a.substring(3, 5)), Integer.parseInt(a.substring(6, 10)));
            out.append(gap < 30 ? "VALID" : "EXPIRED").append('\n');
        }
        System.out.print(out);
    }
}
