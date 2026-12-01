import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int t = (int) readLong(in);
        StringBuilder out = new StringBuilder();
        for (int tc = 0; tc < t; tc++) {
            int n = (int) readLong(in);
            long B = readLong(in);
            long[] key = new long[n];
            long[] p = new long[n];
            for (int i = 0; i < n; i++) {
                p[i] = readLong(in);
                key[i] = p[i] * 100000L + i;   // price first, then index: p * 10^5 + i < 2^63
            }
            Arrays.sort(key);
            // Take the cheapest gifts while the total stays within B.
            long total = 0;
            int k = 0;
            for (int j = 0; j < n; j++) {
                int i = (int) (key[j] % 100000L);
                if (total + p[i] > B) {
                    break;                                                     // viz: stop
                }
                total += p[i];
                k++;                                                           // viz: take
            }
            int[] chosen = new int[k];
            for (int j = 0; j < k; j++) chosen[j] = (int) (key[j] % 100000L);
            Arrays.sort(chosen);
            out.append(k);
            for (int x : chosen) out.append(' ').append(x + 1);
            out.append('\n');                                                  // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }

    static long readLong(DataInputStream in) throws IOException {
        int b = in.read();
        while (b < '0' || b > '9') b = in.read();
        long r = 0;
        while (b >= '0' && b <= '9') { r = r * 10 + (b - '0'); b = in.read(); }
        return r;
    }
}
