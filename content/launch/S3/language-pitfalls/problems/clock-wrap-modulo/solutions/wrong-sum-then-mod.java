import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: keeps the total of all moves and reduces only when printing. floorMod fixes the
    // sign, but the total itself is a long: 10 moves of 10^18 make 10^19, past
    // Long.MAX_VALUE = 9223372036854775807, and the total wraps by 2^64.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(next());
        long m = Long.parseLong(next());
        StringBuilder out = new StringBuilder();
        long total = 0;
        for (int i = 1; i <= n; i++) {
            long k = Long.parseLong(next());
            total += k;
            out.append(Math.floorMod(total, m)).append('\n');
        }
        System.out.print(out);
    }
}
