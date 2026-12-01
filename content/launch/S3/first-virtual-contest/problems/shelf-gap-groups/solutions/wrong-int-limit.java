import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: every height and d fit in int, so everything is int, and the test is written as
    // a[i] > start + d. But start + d can reach 4 * 10^9: it wraps around to a negative
    // number, every jar looks too tall, and every jar gets its own shelf. With heights
    // 1500000000 and 1600000000 and d = 10^9 it prints 2 instead of 1. The samples have
    // no such large start + d.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(next());
        StringBuilder out = new StringBuilder();
        for (int tc = 0; tc < t; tc++) {
            int n = Integer.parseInt(next());
            int d = Integer.parseInt(next());
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = Integer.parseInt(next());
            Arrays.sort(a);
            int shelves = 0, start = 0;
            for (int i = 0; i < n; i++) {
                if (shelves == 0 || a[i] > start + d) {
                    shelves++;
                    start = a[i];
                }
            }
            out.append(shelves).append('\n');
        }
        System.out.print(out);
    }
}
