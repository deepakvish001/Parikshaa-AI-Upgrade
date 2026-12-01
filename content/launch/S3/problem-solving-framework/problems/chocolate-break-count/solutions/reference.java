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
        int q = Integer.parseInt(next());
        StringBuilder out = new StringBuilder();
        for (int box = 1; box <= q; box++) {
            int k = Integer.parseInt(next());
            long need = 0;
            for (int j = 0; j < k; j++) {
                // long, not int: r * c reaches 10^18.
                long r = Long.parseLong(next());
                long c = Long.parseLong(next());
                need += r * c - 1;                                             // viz: piece
            }
            out.append(need).append(' ').append(need).append('\n');           // viz: box
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
