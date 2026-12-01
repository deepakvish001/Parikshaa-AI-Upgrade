import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] t = new int[n];
        for (int i = 0; i < n; i++) t[i] = in.nextInt();
        Arrays.sort(t);
        // After sorting, a missing number can only sit between 2 neighbours a < b: it is a + 1 .. b - 1.
        // Tickets are at most 10^9, so a + 1 fits in an int.
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < n; i++) {
            int a = t[i - 1], b = t[i];  // viz: pair
            for (int x = a + 1; x < b; x++) {
                if (out.length() > 0) out.append(' ');
                out.append(x);  // viz: gap
            }
        }
        if (out.length() == 0) out.append("NONE");
        out.append('\n');
        System.out.print(out);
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
