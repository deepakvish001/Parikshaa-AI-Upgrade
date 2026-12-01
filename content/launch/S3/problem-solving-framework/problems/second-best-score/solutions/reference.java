import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // 1 pass. best and second are the 2 highest DIFFERENT scores so far; c1 and c2 count them.
    // NEG is below every score, so it means "no score yet".
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        final long NEG = Long.MIN_VALUE;
        int n = Integer.parseInt(next());
        long best = NEG, second = NEG;
        int c1 = 0, c2 = 0;
        for (int k = 0; k < n; k++) {
            long x = Long.parseLong(next());
            if (x > best) {
                second = best;
                c2 = c1;
                best = x;
                c1 = 1;                                                        // viz: new-best
            } else if (x == best) {
                c1++;                                                          // viz: tie-best
            } else if (x > second) {
                second = x;
                c2 = 1;                                                        // viz: new-second
            } else if (x == second) {
                c2++;                                                          // viz: tie-second
            }
        }
        String out = second == NEG ? "NONE" : second + " " + c2;               // viz: answer
        System.out.println(out);
    }
}
