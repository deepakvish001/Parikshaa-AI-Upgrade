import java.io.*;
import java.util.*;

public class Main {
    // Wrong: always returns half * half. For an odd e, e / 2 drops the remainder,
    // so the extra factor b is lost: 2^5 comes out as (2^2)^2 = 16 instead of 32.
    static long fastPow(long b, long e, long m) {
        if (e == 0) return 1 % m;
        long half = fastPow(b, e / 2, m);
        return half * half % m;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            long b = Long.parseLong(st.nextToken()), e = Long.parseLong(st.nextToken()), m = Long.parseLong(st.nextToken());
            out.append(fastPow(b % m, e, m)).append('\n');
        }
        System.out.print(out);
    }
}
