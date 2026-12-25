import java.io.*;
import java.util.*;

public class Main {
    // Return the latest minute to start mixing so that every dose is ready by minute D, or -1.
    static long latestStart(long D, int[] mix, int[] rest) {
        int n = mix.length;
        long[] order = new long[n];
        for (int i = 0; i < n; i++) order[i] = rest[i] * 100000L + mix[i];
        Arrays.sort(order);
        long busy = 0, need = 0;
        for (int k = n - 1; k >= 0; k--) {
            busy += order[k] % 100000;  // viz: mixing
            need = Math.max(need, busy + order[k] / 100000);  // viz: ready
        }
        return D >= need ? D - need : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long D = in.nextLong();
        int[] mix = new int[n], rest = new int[n];
        for (int i = 0; i < n; i++) mix[i] = in.nextInt();
        for (int i = 0; i < n; i++) rest[i] = in.nextInt();
        System.out.println(latestStart(D, mix, rest));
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
