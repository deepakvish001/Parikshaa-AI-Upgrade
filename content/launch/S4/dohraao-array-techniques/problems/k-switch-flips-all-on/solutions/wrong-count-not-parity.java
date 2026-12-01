import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        String s = in.next();
        int[] stop = new int[n + 1];
        // Bug: active counts the presses that cover lamp i, and the lamp is tested with
        // lamp ^ active. With 2 presses active, 0 ^ 2 = 2 looks "on", but the lamp is off.
        int active = 0;
        long presses = 0;
        for (int i = 0; i < n; i++) {
            active -= stop[i];
            if (((s.charAt(i) - '0') ^ active) == 0) {
                if (i + k > n) {
                    presses = -1;
                    break;
                }
                presses++;
                active++;
                stop[i + k]++;
            }
        }
        System.out.println(presses);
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
