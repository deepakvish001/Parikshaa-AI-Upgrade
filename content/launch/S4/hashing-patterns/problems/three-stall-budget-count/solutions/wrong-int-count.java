import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the number of ways in int. With 4000 stalls of the same price and T = 3 times
    // that price, every triple works: 10658668000 ways, which wraps around in an int.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long T = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        HashMap<Long, Integer> before = new HashMap<>();
        int ways = 0;
        for (int j = 0; j < n; j++) {
            for (int k = j + 1; k < n; k++) {
                Integer c = before.get(T - a[j] - a[k]);
                if (c != null) ways += c;
            }
            before.merge(a[j], 1, Integer::sum);
        }
        System.out.println(ways);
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
