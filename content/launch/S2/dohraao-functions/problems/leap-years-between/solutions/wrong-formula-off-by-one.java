import java.io.*;
import java.util.*;

public class Main {
    // Leap years in 1..y.
    static long leapUpTo(long y) {
        return y / 4 - y / 100 + y / 400;
    }

    // Wrong: subtracts leapUpTo(y1) instead of leapUpTo(y1 - 1), so the first year y1 is never counted.
    static long countLeapYears(long y1, long y2) {
        return leapUpTo(y2) - leapUpTo(y1);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            long y1 = Long.parseLong(st.nextToken()), y2 = Long.parseLong(st.nextToken());
            out.append(countLeapYears(y1, y2)).append('\n');
        }
        System.out.print(out);
    }
}
