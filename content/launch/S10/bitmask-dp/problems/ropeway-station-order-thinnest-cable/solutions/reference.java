import java.io.*;
import java.util.*;

public class Main {
    // s[k] and c[k] are the list and size of group k. Return the value.
    static int thinnestCable(int n, String[] s, int[] c) {
        int size = 1 << n;
        int[] inside = new int[size], best = new int[size];
        int people = 0;
        for (int k = 0; k < s.length; k++) {
            int mask = 0;
            for (int i = 0; i < n; i++)
                if (s[k].charAt(i) == '1') mask |= 1 << i;
            inside[mask] += c[k];
            people += c[k];
        }
        for (int i = 0; i < n; i++)
            for (int mask = 0; mask < size; mask++)
                if ((mask >> i & 1) != 0) inside[mask] += inside[mask ^ 1 << i];
        for (int mask = 1; mask < size; mask++) {
            int low = Integer.MAX_VALUE;
            for (int rest = mask; rest != 0; rest &= rest - 1) low = Math.min(low, best[mask ^ (rest & -rest)]);
            int load = people - inside[mask] - inside[size - 1 - mask];
            best[mask] = Math.max(low, load);  // viz: set
        }
        return best[size - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        String[] s = new String[m];
        int[] c = new int[m];
        for (int k = 0; k < m; k++) {
            s[k] = in.next();
            c[k] = in.nextInt();
        }
        System.out.println(thinnestCable(n, s, c));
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
