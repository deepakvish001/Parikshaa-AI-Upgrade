import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the loop is right, but it returns b. When the loop ends b is always 0,
    // so the gcd is 0 and the lcm divides by zero.
    static long gcdOf(long a, long b) {
        while (b != 0) {
            long r = a % b;
            a = b;
            b = r;
        }
        return b;
    }

    static long lcmOf(long a, long b) {
        return a / gcdOf(a, b) * b;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            long a = Long.parseLong(st.nextToken()), b = Long.parseLong(st.nextToken());
            out.append(gcdOf(a, b)).append(' ').append(lcmOf(a, b)).append('\n');
        }
        System.out.print(out);
    }
}
