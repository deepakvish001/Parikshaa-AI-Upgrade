import java.io.*;
import java.util.*;

// Mistake: numbers the dishes from 1 and tests bit i for dish i, so dish 1 (the first) is read
// from bit 1 instead of bit 0, and bit 0 is never looked at.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] name = new String[n + 1];
        int[] price = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            name[i] = in.next();
            price[i] = in.nextInt();
        }
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            int m = in.nextInt();
            StringBuilder line = new StringBuilder();
            int total = 0;
            for (int i = 1; i <= n; i++) {
                if (((m >> i) & 1) == 1) {
                    line.append(name[i]).append(' ');
                    total += price[i];
                }
            }
            if (line.length() == 0) line.append("none ");
            out.append(line).append(total).append('\n');
        }
        System.out.print(out);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
