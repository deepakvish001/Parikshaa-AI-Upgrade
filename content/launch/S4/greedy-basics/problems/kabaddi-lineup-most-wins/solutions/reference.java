import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] r = new int[n], d = new int[n];
        for (int i = 0; i < n; i++) r[i] = in.nextInt();   // our raiders
        for (int i = 0; i < n; i++) d[i] = in.nextInt();   // their defenders
        Arrays.sort(r);
        Arrays.sort(d);
        int wins = 0;   // d[0..wins-1] are beaten; d[wins] is the weakest defender not beaten yet
        int rest = 0;   // raiders who cannot beat anyone left; they will face the leftover defenders
        for (int k = 0; k < n; k++) {
            if (wins < n && r[k] > d[wins]) {
                wins++;   // viz: win
            } else {
                rest++;   // viz: rest
            }
        }
        System.out.println(wins);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
