import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // Wrong: b is used as it is. In Java -2 % MOD is -2, not 1000000005, so for a negative b
    // and an odd e the result is negative, and that negative number is printed.
    static long powMod(long b, int e) {
        if (e == 0) return 1;
        return b * powMod(b, e - 1) % MOD;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            long b = Long.parseLong(st.nextToken());
            int e = Integer.parseInt(st.nextToken());
            out.append(powMod(b, e)).append('\n');
        }
        System.out.print(out);
    }
}
