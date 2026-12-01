import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int t = readInt(in);
        StringBuilder out = new StringBuilder();
        for (int tc = 0; tc < t; tc++) {
            int n = readInt(in);
            int[] c = new int[n];
            for (int i = 0; i < n; i++) c[i] = readInt(in);
            Arrays.sort(c);
            // Count each run of equal colours; the last run ends at i = n - 1.
            int top = 0, ways = 0, run = 0;
            for (int i = 0; i < n; i++) {
                run++;
                if (i + 1 == n || c[i + 1] != c[i]) {
                    if (run > top) {
                        top = run;
                        ways = 1;                                              // viz: new-top
                    } else if (run == top) {
                        ways++;                                                // viz: tie
                    }
                    run = 0;
                }
            }
            out.append(n - top).append(' ').append(ways).append('\n');         // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }

    static int readInt(DataInputStream in) throws IOException {
        int b = in.read();
        while (b < '0' || b > '9') b = in.read();
        int r = 0;
        while (b >= '0' && b <= '9') { r = r * 10 + (b - '0'); b = in.read(); }
        return r;
    }
}
