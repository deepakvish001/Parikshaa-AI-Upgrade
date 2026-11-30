import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the total is an int. 10^9 rupees times 3 thalis is already above
    // 2147483647, so the sum wraps around and a wrong (even negative) total is printed.
    static int multiply(int a, int b) {
        if (b == 0) return 0;
        return a + multiply(a, b - 1);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int a = Integer.parseInt(st.nextToken()), b = Integer.parseInt(st.nextToken());
            out.append(multiply(a, b)).append('\n');
        }
        System.out.print(out);
    }
}
