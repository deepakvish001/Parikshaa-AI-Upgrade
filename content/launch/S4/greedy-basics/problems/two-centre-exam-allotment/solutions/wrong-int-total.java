import java.io.*;
import java.util.*;

// Right greedy, wrong type: the total is kept in an int. With 38000 students paying close to 10^9 each,
// the total is about 3.6 * 10^13 and wraps around past 2^31 - 1.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] d = new int[2 * n];
        int total = 0;
        for (int i = 0; i < 2 * n; i++) {
            int a = in.nextInt(), b = in.nextInt();
            total += b;
            d[i] = a - b;
        }
        Arrays.sort(d);
        for (int k = 0; k < n; k++) total += d[k];
        System.out.println(total);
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
