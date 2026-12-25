import java.io.*;
import java.util.*;

public class Main {
    static long[] allValues(String slip) {
        long[] nums = new long[slip.length()];
        char[] signs = new char[slip.length()];
        int m = 0;
        long now = 0;
        for (char c : slip.toCharArray()) {
            if (c >= '0' && c <= '9') now = now * 10 + (c - '0');
            else {
                nums[m] = now;
                signs[m] = c;
                m++;
                now = 0;
            }
        }
        nums[m++] = now;
        long[][][] table = new long[m][m][];
        for (int i = 0; i < m; i++) table[i][i] = new long[] {nums[i]};
        for (int width = 2; width <= m; width++) {
            for (int i = 0; i + width <= m; i++) {
                int j = i + width - 1;
                int size = 0;
                for (int k = i; k < j; k++) size += table[i][k].length * table[k + 1][j].length;
                table[i][j] = new long[size];
                int at = 0;
                for (int k = i; k < j; k++) {
                    for (long a : table[i][k]) {
                        for (long b : table[k + 1][j]) {
                            long value = signs[k] == '+' ? a + b : signs[k] == '-' ? a - b : a * b;
                            table[i][j][at++] = value;  // viz: join
                        }
                    }
                }
            }
        }
        long[] result = table[0][m - 1].clone();
        Arrays.sort(result);
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String slip = in.next();
        StringBuilder out = new StringBuilder();
        for (long value : allValues(slip)) out.append(value).append(' ');
        System.out.println(out.toString().trim());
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
