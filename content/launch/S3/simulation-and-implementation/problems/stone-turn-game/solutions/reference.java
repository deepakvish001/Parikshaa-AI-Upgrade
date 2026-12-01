import java.io.*;
import java.util.*;

public class Main {
    // A turn leaves x - (x + 1) / 2 = x / 2 marbles; count the turns until 0.
    static int turnsFor(long x) {
        int t = 0;
        while (x > 0) {
            x /= 2;
            t++;
        }
        return t;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        long[] a = new long[n];
        int read = 0;
        while (read < n) {
            if (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
            else a[read++] = Long.parseLong(st.nextToken());
        }
        long total = 0;
        for (int i = 0; i < n; i++) {
            int need = turnsFor(a[i]);
            total += need;                                                     // viz: count
        }
        // All piles reach 1 marble first; then the leftmost rule empties pile 1, 2, ..., n.
        long firstOne = total - n;
        char[] letters = new char[n];
        for (int i = 0; i < n; i++) {
            long turn = firstOne + i + 1;
            letters[i] = (turn % 2 == 1) ? 'A' : 'B';                          // viz: empty
        }
        StringBuilder out = new StringBuilder();
        out.append(total).append('\n').append(letters).append('\n');
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
