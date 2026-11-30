import java.io.*;
import java.util.*;

public class Main {
    // Wrong: p is a long, but the middle is computed as 1 << (k - 1), an int shift.
    // Java uses only the last 5 bits of the shift for an int, so for k - 1 >= 32 it shifts by
    // (k - 1) % 32 (1 << 40 is 256), and 1 << 31 is negative. From k = 32 on the middle is wrong.
    static long redPrefix(int k, long p) {
        if (k == 1) return p;
        long mid = 1 << (k - 1);
        if (p < mid) return redPrefix(k - 1, p);
        long q = p - mid;
        long back = 2 * mid - 1 - p;
        return q + redPrefix(k - 1, back);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int k = Integer.parseInt(st.nextToken());
            long p = Long.parseLong(st.nextToken());
            out.append(redPrefix(k, p)).append('\n');
        }
        System.out.print(out);
    }
}
