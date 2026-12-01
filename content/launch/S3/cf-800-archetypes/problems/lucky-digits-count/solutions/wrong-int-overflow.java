import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: the same length-by-length listing, but in int. n fits in int, so it looks safe.
    // For a 9-digit good number x, 10 * x + d passes 2^31 and wraps around: 10 * 444444444 + 4
    // becomes 149477148, which is <= n, so a number that does not exist is counted.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(next());
        StringBuilder out = new StringBuilder();
        for (int tc = 0; tc < t; tc++) {
            int n = Integer.parseInt(next());
            int a = Integer.parseInt(next()), b = Integer.parseInt(next());
            int count = 0;
            ArrayList<Integer> level = new ArrayList<>();
            level.add(0);
            int[] ds = {a, b};
            // n has at most 10 digits, so 10 rounds of "append a digit" are enough.
            for (int len = 1; len <= 10; len++) {
                ArrayList<Integer> nxt = new ArrayList<>();
                for (int x : level) {
                    for (int d : ds) {
                        int y = 10 * x + d;
                        if (y <= n) {
                            count++;
                            nxt.add(y);
                        }
                    }
                }
                level = nxt;
            }
            out.append(count).append('\n');
        }
        System.out.print(out);
    }
}
