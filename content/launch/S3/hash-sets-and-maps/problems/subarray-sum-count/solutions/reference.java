import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = (int) nextLong(in);
        long k = nextLong(in);
        // Long keys: a prefix sum can reach 10^14. The counts are Integer: one prefix value can
        // appear at most n + 1 times. The answer itself is a long (up to about 5 * 10^9).
        HashMap<Long, Integer> seen = new HashMap<>(4 * n + 4);
        seen.put(0L, 1);   // viz: start
        long pre = 0, ans = 0;
        for (int r = 0; r < n; r++) {
            long x = nextLong(in);
            pre += x;
            ans += seen.getOrDefault(pre - k, 0);   // viz: look
            seen.merge(pre, 1, Integer::sum);   // viz: add
        }
        System.out.println(ans);
    }

    private static long nextLong(DataInputStream in) throws IOException {
        int b = in.read();
        while (b != '-' && (b < '0' || b > '9')) b = in.read();
        boolean neg = false;
        if (b == '-') {
            neg = true;
            b = in.read();
        }
        long value = 0;
        while (b >= '0' && b <= '9') {
            value = value * 10 + (b - '0');
            b = in.read();
        }
        return neg ? -value : value;
    }
}
