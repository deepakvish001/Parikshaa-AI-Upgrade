import java.io.*;
import java.util.*;

public class Main {
    static long gcdOf(long a, long b) {
        while (b != 0) {
            long r = a % b;
            a = b;
            b = r;
        }
        return a;
    }

    // Wrong: treats zero as "already simple" and prints 0/q. But 0/9 in lowest
    // terms is 0/1, because gcd(0, 9) = 9 divides both sides.
    static void printLowest(long p, long q, StringBuilder out) {
        if (p == 0) {
            out.append("0/").append(q).append('\n');
            return;
        }
        long g = gcdOf(p, q);
        out.append(p / g).append('/').append(q / g).append('\n');
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            long p = Long.parseLong(st.nextToken()), q = Long.parseLong(st.nextToken());
            printLowest(p, q, out);
        }
        System.out.print(out);
    }
}
