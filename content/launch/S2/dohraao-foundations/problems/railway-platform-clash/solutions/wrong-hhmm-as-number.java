import java.io.*;
import java.util.*;

public class Main {
    // Wrong: turns "HH:MM" into HH * 100 + MM, so 23:59 becomes 2359, not 1439.
    // The array has room for the 1440 minutes of a day only, so any time from 14:40 on
    // is past its end and the program crashes.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        int[] diff = new int[1441];
        for (int k = 0; k < n; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String a = st.nextToken(), d = st.nextToken();
            diff[Integer.parseInt(a.substring(0, 2)) * 100 + Integer.parseInt(a.substring(3, 5))] += 1;
            diff[Integer.parseInt(d.substring(0, 2)) * 100 + Integer.parseInt(d.substring(3, 5))] -= 1;
        }
        int cur = 0, best = 0;
        for (int m = 0; m < 1440; m++) {
            cur += diff[m];
            if (cur > best) best = cur;
        }
        System.out.println(best);
    }
}
