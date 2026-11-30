import java.io.*;
import java.util.*;

public class Main {
    // Bug: counts the wrong digit on both sides: the zeros on the left and the ones on the
    // right. That is the cost of the strip 1...10...0, green first and red after.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            String s = in.next();
            int[] zeros = new int[n + 1];
            for (int i = 0; i < n; i++) zeros[i + 1] = zeros[i] + (s.charAt(i) == '0' ? 1 : 0);
            int allZeros = zeros[n], best = n;
            for (int c = 0; c <= n; c++) {
                int leftZeros = zeros[c];
                int rightOnes = (n - c) - (allZeros - zeros[c]);
                best = Math.min(best, leftZeros + rightOnes);
            }
            out.append(best).append('\n');
        }
        System.out.print(out);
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
