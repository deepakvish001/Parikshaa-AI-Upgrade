import java.io.*;
import java.util.*;

public class Main {
    static int checkDigit(long x) {
        int total = 0, turn = 0;
        while (x > 0) {
            int digit = (int) (x % 10);
            x /= 10;
            if (digit != 0) {
                int product = digit * (turn % 3 + 1);
                total += product / 10 + product % 10;  // viz: add
                turn++;
            }
        }
        return (10 - total % 10) % 10;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) out.append(checkDigit(in.nextLong())).append('\n');
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
