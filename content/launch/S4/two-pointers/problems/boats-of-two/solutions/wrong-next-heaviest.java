import java.io.*;
import java.util.*;

// Mistake: tries to pair the heaviest person with the NEXT heaviest. That pair rarely fits, and
// when it does not, the heaviest rides alone even though the lightest person would have fit.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long cap = in.nextLong();
        long[] w = new long[n];
        for (int i = 0; i < n; i++) w[i] = in.nextLong();
        Arrays.sort(w);
        int r = n - 1;
        long boats = 0;
        while (r >= 0) {
            if (r >= 1 && w[r] + w[r - 1] <= cap) r -= 2;
            else r -= 1;
            boats++;
        }
        System.out.println(boats);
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
