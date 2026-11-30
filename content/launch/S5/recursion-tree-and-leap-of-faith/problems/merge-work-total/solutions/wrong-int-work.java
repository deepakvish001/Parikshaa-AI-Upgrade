import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the pair idea is right, but the work is kept in int ("each level adds only n").
    // The total is about n * log2(n): already for n around 10^8 it passes 2147483647 and wraps.
    static int[] workPair(long m) {
        if (m == 1) return new int[]{0, 2};
        int[] sub = workPair(m / 2);
        int a = sub[0], b = sub[1];
        int k = (int) m;
        if (m % 2 == 0) return new int[]{k + 2 * a, k + 1 + a + b};
        return new int[]{k + a + b, k + 1 + 2 * b};
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            long n = Long.parseLong(br.readLine().trim());
            out.append(workPair(n)[0]).append('\n');
        }
        System.out.print(out);
    }
}
