import java.io.*;
import java.util.*;

public class Main {
    // Return the number of deploys that get no blame.
    static int safeDeploys(int[] deploys, int[] alerts, int w) {
        int quiet = 0;
        int j = 0;
        for (int i = 0; i < deploys.length; i++) {
            int d = deploys[i];  // viz: quiet
            while (j < alerts.length && alerts[j] < d) j++;
            boolean loud = j < alerts.length && alerts[j] - d <= w && (i + 1 == deploys.length || alerts[j] < deploys[i + 1]);
            if (!loud) quiet++;
        }
        return quiet;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), w = in.nextInt();
        int[] deploys = new int[n];
        int[] alerts = new int[m];
        for (int i = 0; i < n; i++) deploys[i] = in.nextInt();
        for (int i = 0; i < m; i++) alerts[i] = in.nextInt();
        System.out.println(safeDeploys(deploys, alerts, w));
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
