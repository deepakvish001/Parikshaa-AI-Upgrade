import java.io.*;
import java.util.*;

public class Main {
    // files[i] and limits[i] describe rack i. Return the number of stretches.
    static long patientWins(int[] files, int[] limits) {
        int n = files.length;
        int[] prefix = new int[n + 1];
        for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] ^ (files[i] % (limits[i] + 1));
        Arrays.sort(prefix);
        long total = 0, run = 0;
        for (int i = 1; i <= n; i++) {
            run = prefix[i] == prefix[i - 1] ? run + 1 : 0;
            total += run;  // viz: rack
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] files = new int[n], limits = new int[n];
        for (int i = 0; i < n; i++) files[i] = in.nextInt();
        for (int i = 0; i < n; i++) limits[i] = in.nextInt();
        System.out.println(patientWins(files, limits));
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
