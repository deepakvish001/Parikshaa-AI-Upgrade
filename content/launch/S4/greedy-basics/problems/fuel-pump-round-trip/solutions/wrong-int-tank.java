import java.io.*;
import java.util.*;

// Mistake: keeps tank and total in an int. Three pumps of 10^9 spare litres make 3 * 10^9, which wraps
// round to a negative int, so the walk "runs dry" where it does not and moves the start.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] g = new int[n + 1], c = new int[n + 1];
        for (int i = 1; i <= n; i++) g[i] = in.nextInt();
        for (int i = 1; i <= n; i++) c[i] = in.nextInt();
        int start = 1, tank = 0, total = 0;
        for (int i = 1; i <= n; i++) {
            int d = g[i] - c[i];
            total += d;
            tank += d;
            if (tank < 0) {
                start = i + 1;
                tank = 0;
            }
        }
        System.out.println(total >= 0 ? start : -1);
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
