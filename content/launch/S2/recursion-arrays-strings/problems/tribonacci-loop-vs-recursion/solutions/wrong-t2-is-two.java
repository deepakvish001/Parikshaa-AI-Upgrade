import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // Wrong: starts with T(2) = 2 (as if T(2) were T(0) + T(1) + 1). The rule says T(2) = 1,
    // so every value from n = 2 on is wrong.
    static long tribMod(int n) {
        if (n == 0) return 0;
        if (n == 1) return 1;
        long a = 0, b = 1, c = 2;
        for (int i = 3; i <= n; i++) {
            long nxt = (a + b + c) % MOD;
            a = b;
            b = c;
            c = nxt;
        }
        return c;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            int n = Integer.parseInt(br.readLine().trim());
            out.append(tribMod(n)).append('\n');
        }
        System.out.print(out);
    }
}
