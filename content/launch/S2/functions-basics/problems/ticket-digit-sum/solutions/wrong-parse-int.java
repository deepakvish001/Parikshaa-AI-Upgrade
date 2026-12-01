import java.io.*;
import java.util.*;

public class Main {
    // Wrong: reads each ticket with Integer.parseInt into an int. A ticket above
    // 2147483647 throws NumberFormatException, so the program crashes.
    static int digitSum(int n) {
        int total = 0;
        while (n > 0) {
            total += n % 10;
            n /= 10;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int a = Integer.parseInt(st.nextToken()), b = Integer.parseInt(st.nextToken());
            int sa = digitSum(a), sb = digitSum(b);
            if (sa > sb) out.append("FIRST\n");
            else if (sa < sb) out.append("SECOND\n");
            else out.append("EQUAL\n");
        }
        System.out.print(out);
    }
}
