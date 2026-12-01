import java.io.*;
import java.util.*;

// WRONG: does the maths in double to "avoid overflow". A double keeps only
// about 15-16 digits, and n * (n - 1) / 2 has 18 digits for n near 10^9,
// so the last digits are rounded away.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int tc = 0; tc < t; tc++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            double n = Double.parseDouble(st.nextToken());
            double m = Double.parseDouble(st.nextToken());
            double ans = n * (n - 1) / 2 - m * (m - 1) / 2;
            out.append((long) ans).append('\n');
        }
        System.out.print(out);
    }
}
