import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353L;

    static int frames = 0;

    // Wrong: forgets % MOD after multiplying by b when e is odd. The result can then be
    // almost 10^18, and the next level's half * half overflows a 64-bit long.
    static long fastPow(long b, long e) {
        frames++;
        if (e == 0) return 1;
        long half = fastPow(b, e / 2);
        long result = half * half % MOD;
        if (e % 2 == 1) result = result * b;
        return result;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            long b = Long.parseLong(st.nextToken()) % MOD;
            long e = Long.parseLong(st.nextToken());
            frames = 0;
            long value = fastPow(b, e);
            out.append(value).append(' ').append(frames).append('\n');
        }
        System.out.print(out);
    }
}
