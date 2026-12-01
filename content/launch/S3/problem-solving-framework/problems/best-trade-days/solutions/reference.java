import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(next());
        long[] price = new long[n + 1];
        for (int i = 1; i <= n; i++) price[i] = Long.parseLong(next());
        // Strict < for the minimum and strict > for the best: earliest buy, then earliest sell.
        long low = price[1], best = 0;
        int lowDay = 1, buy = 0, sell = 0;
        for (int day = 1; day <= n; day++) {
            long p = price[day];
            long gain = p - low;                                               // viz: day
            if (gain > best) {
                best = gain;
                buy = lowDay;
                sell = day;
            }
            if (p < low) {
                low = p;
                lowDay = day;
            }
        }
        StringBuilder out = new StringBuilder();
        out.append(best).append(' ').append(buy).append(' ').append(sell).append('\n'); // viz: answer
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
