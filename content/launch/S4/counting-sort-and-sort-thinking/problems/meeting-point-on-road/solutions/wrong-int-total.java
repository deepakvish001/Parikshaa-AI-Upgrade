import java.io.*;
import java.util.*;

// Mistake: adds the walks in an int. Each position fits, but the total of many long walks
// passes 2^31 - 1 and wraps around, so a wrong (even negative) total is printed.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] x = new int[n];
        for (int i = 0; i < n; i++) x[i] = in.nextInt();
        Arrays.sort(x);
        int p = x[(n - 1) / 2];
        int total = 0;
        for (int v : x) total += Math.abs(v - p);
        System.out.println(total + " " + p);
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
