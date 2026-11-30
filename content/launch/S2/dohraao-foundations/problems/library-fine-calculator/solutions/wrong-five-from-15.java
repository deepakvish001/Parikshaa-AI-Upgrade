import java.io.*;
import java.util.*;

public class Main {
    // Wrong: charges 5 rupees for every late day, from day 15 on,
    // forgetting that days 15..30 cost only 2 rupees.
    static boolean isLeap(int y) { return y % 4 == 0 && (y % 100 != 0 || y % 400 == 0); }

    static int dayNumber(String s) {
        int[] md = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
        int dd = Integer.parseInt(s.substring(0, 2)), mm = Integer.parseInt(s.substring(3, 5)), yy = Integer.parseInt(s.substring(6, 10));
        int days = 0;
        for (int y = 2000; y < yy; y++) days += isLeap(y) ? 366 : 365;
        for (int m = 1; m < mm; m++) days += md[m - 1] + ((m == 2 && isLeap(yy)) ? 1 : 0);
        return days + dd - 1;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String a = st.nextToken(), b = st.nextToken();
            int late = dayNumber(b) - dayNumber(a) - 14;
            out.append(late > 0 ? 5 * late : 0).append('\n');
        }
        System.out.print(out);
    }
}
