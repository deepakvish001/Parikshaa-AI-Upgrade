import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // n is the upper limit as a string. Return the count modulo MOD.
    static long blankCodes(String n) {
        int size = n.length();
        char[] screen = new char[size];
        int[] depth = new int[size];
        int[] top = new int[size];
        int length = 0;
        for (int i = 0; i < size; i++) {
            depth[i] = length;
            top[i] = length > 0 ? screen[length - 1] - '0' : -1;
            if (length > 0 && screen[length - 1] == n.charAt(i)) length--;
            else screen[length++] = n.charAt(i);
        }
        long total = length == 0 ? 1 : 0;
        long[] row = new long[size + 2];
        long[] next = new long[size + 2];
        row[0] = 1;
        for (int r = 0; r < size; r++) {
            int i = size - 1 - r;
            int h = depth[i], low = i == 0 ? 1 : 0, digit = n.charAt(i) - '0';
            total = (total + (digit - low) * row[h + 1]) % MOD;  // viz: branch
            if (h > 0 && low <= top[i] && top[i] < digit) total = (total + row[h - 1] - row[h + 1] + MOD) % MOD;
            if (r % 2 == 1 && r + 1 < size) total = (total + 9 * row[1]) % MOD;
            next[0] = 10 * row[1] % MOD;
            for (int d = 1; d <= size; d++) next[d] = (row[d - 1] + 9 * row[d + 1]) % MOD;
            long[] swap = row;
            row = next;
            next = swap;  // viz: grow
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(blankCodes(in.next()));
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
