import java.io.*;
import java.util.*;

// Bug: the right order, but the total fine is an int. With 100000 orders the fines add up to far
// more than 2147483647 rupees and the total wraps round.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] t = new long[n], w = new long[n];
        for (int i = 0; i < n; i++) t[i] = in.nextLong();
        for (int i = 0; i < n; i++) w[i] = in.nextLong();
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (i, j) -> Long.compare(t[i] * w[j], t[j] * w[i]));
        int clock = 0, total = 0;
        for (int i : order) {
            clock += (int) t[i];
            total += (int) w[i] * clock;
        }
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
