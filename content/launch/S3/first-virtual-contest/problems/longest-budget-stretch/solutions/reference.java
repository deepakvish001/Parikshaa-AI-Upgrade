import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int t = (int) nextLong(in);
        StringBuilder out = new StringBuilder();
        for (int tc = 0; tc < t; tc++) {
            int n = (int) nextLong(in);
            long B = nextLong(in);   // up to 10^14: needs long
            long[] a = new long[n];
            for (int i = 0; i < n; i++) a[i] = nextLong(in);
            int left = 0, best = 0, cnt = 0;
            long s = 0;   // the window sum can pass 2^31 long before it passes B
            for (int right = 0; right < n; right++) {
                s += a[right];
                while (s > B) {
                    s -= a[left];
                    left++;   // viz: shrink
                }
                int length = right - left + 1;
                if (length > best) {
                    best = length;
                    cnt = 1;   // viz: best
                } else if (length == best && length > 0) {
                    cnt++;   // viz: tie
                }
            }
            out.append(best).append(' ').append(cnt).append('\n');   // viz: answer
        }
        System.out.print(out);
    }

    private static long nextLong(DataInputStream in) throws IOException {
        int b = in.read();
        while (b < '0' || b > '9') b = in.read();
        long value = 0;
        while (b >= '0' && b <= '9') {
            value = value * 10 + (b - '0');
            b = in.read();
        }
        return value;
    }
}
