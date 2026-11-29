import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the base case is n < 0, so a reading of exactly 0 is still noted.
    // When k divides n (12 4) the line ends with an extra 0: "12 8 4 0".
    static void countDown(long n, long k, StringBuilder line) {
        if (n < 0) return;
        if (line.length() > 0) line.append(' ');
        line.append(n);
        countDown(n - k, k, line);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            long n = Long.parseLong(st.nextToken()), k = Long.parseLong(st.nextToken());
            StringBuilder line = new StringBuilder();
            countDown(n, k, line);
            out.append(line).append('\n');
        }
        System.out.print(out);
    }
}
