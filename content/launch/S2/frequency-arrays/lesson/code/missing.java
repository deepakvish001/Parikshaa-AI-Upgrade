import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();              // the tickets should be 1..n, but one is missing
        boolean[] seen = new boolean[n + 1];
        long sum = 0;
        for (int i = 0; i < n - 1; i++) {
            int x = in.nextInt();
            seen[x] = true;
            sum += x;
        }
        int missingByCount = -1;
        for (int v = 1; v <= n; v++)
            if (!seen[v]) missingByCount = v;
        long missingBySum = (long) n * (n + 1) / 2 - sum;   // 1 + 2 + ... + n minus what we saw
        System.out.println(missingByCount + " " + missingBySum);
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
