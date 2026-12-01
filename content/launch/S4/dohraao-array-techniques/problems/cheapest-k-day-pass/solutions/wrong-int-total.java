import java.io.*;
import java.util.*;

// Mistake: keeps the running total in an int. 3 nights at 10^9 already make 3 * 10^9, more than
// 2^31 - 1, so the total wraps around to a negative number and looks "cheap".
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        int total = 0;
        for (int i = 0; i < k; i++) total += c[i];
        int best = total;
        int start = 1;
        for (int i = k; i < n; i++) {
            total += c[i] - c[i - k];
            if (total < best) {
                best = total;
                start = i - k + 2;
            }
        }
        System.out.println(best + " " + start);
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
