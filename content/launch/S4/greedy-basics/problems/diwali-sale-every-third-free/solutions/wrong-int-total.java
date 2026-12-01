import java.io.*;
import java.util.*;

// Mistake: the right greedy, but the total is an int. 3 items of 10^9 already make 2 * 10^9 to pay,
// and a few more pass 2^31 - 1 and wrap round to a wrong (even negative) total.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        Arrays.sort(p);
        int pay = 0;
        for (int i = 0; i < n; i++) {
            if (i % 3 != 2) pay += p[n - 1 - i];
        }
        System.out.println(pay);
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
