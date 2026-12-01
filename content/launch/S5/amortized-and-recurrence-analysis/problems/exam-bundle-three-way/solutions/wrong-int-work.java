import java.io.*;
import java.util.*;

public class Main {
    static HashMap<Long, Integer> memo = new HashMap<>();

    // Bug: the work is kept in an int. For n around 10^8 the total already passes 2147483647
    // and wraps around.
    static int work(long n) {
        if (n == 0) return 0;
        Integer known = memo.get(n);
        if (known != null) return known;
        int res = (int) n + work(n / 2) + work(n / 3) + work(n / 6);
        memo.put(n, res);
        return res;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) out.append(work(in.nextLong())).append('\n');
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

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
