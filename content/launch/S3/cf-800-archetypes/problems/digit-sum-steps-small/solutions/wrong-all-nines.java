import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: the smallest number with digit sum s when digits MAY repeat: s % 9, then s / 9
    // nines. It fits every s up to 17, but s = 18 gives 99, which repeats the digit 9.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(next());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            int s = Integer.parseInt(next());
            if (s > 45) {
                out.append("-1\n");
                continue;
            }
            if (s % 9 != 0) out.append(s % 9);
            for (int k = 0; k < s / 9; k++) out.append('9');
            out.append('\n');
        }
        System.out.print(out);
    }
}
