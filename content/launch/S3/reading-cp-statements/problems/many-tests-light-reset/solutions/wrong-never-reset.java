import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: the table is never cleared, so tickets of earlier buses still count.
    // For buses "5 5 8 8" and "8 6 6" it prints 8 3 for the second bus instead of 6 2.
    static int[] cnt = new int[1000001];

    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(next());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = Integer.parseInt(next());
            int bestV = 0, bestC = 0;
            for (int i = 0; i < n; i++) {
                int x = Integer.parseInt(next());
                int c = ++cnt[x];
                if (c > bestC || (c == bestC && x < bestV)) {
                    bestV = x;
                    bestC = c;
                }
            }
            out.append(bestV).append(' ').append(bestC).append('\n');
        }
        System.out.print(out);
    }
}
