import java.io.*;
import java.util.*;

public class Main {
    // Wrong: keeps the factorials in an int array. 13! = 6227020800 does not fit, so from
    // 13 letters on the block size wraps to a wrong number and the letters picked are wrong.
    static String kthArrangement(String pool, long k, int[] fact) {
        int m = pool.length();
        if (m == 0) return "";
        long block = fact[m - 1];
        int idx = (int) ((k - 1) / block);
        char first = pool.charAt(idx);
        String rest = pool.substring(0, idx) + pool.substring(idx + 1);
        return first + kthArrangement(rest, k - idx * block, fact);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int[] fact = new int[21];
        fact[0] = 1;
        for (int i = 1; i <= 20; i++) fact[i] = fact[i - 1] * i;
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            char[] c = in.next().toCharArray();
            long k = in.nextLong();
            Arrays.sort(c);
            out.append(kthArrangement(new String(c), k, fact)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
