import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the window total and the best total in int. 3 rounds near 10^9 already pass
    // 2^31 - 1, and the total wraps around to a negative number.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        HashSet<Integer> seen = new HashSet<>();
        int l = 0;
        int s = 0, best = 0;
        for (int r = 0; r < n; r++) {
            int x = p[r];
            while (seen.contains(x)) {
                seen.remove(p[l]);
                s -= p[l];
                l++;
            }
            seen.add(x);
            s += x;
            best = Math.max(best, s);
        }
        System.out.println(best);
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
