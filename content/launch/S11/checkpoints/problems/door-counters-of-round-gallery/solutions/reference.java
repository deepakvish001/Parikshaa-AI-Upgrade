import java.io.*;
import java.util.*;

public class Main {
    static int countNights(int n, int[] uses) {
        int used = 0, blocks = 0, odd = 0;
        for (int i = 0; i < n; i++) {
            int before = uses[(i + n - 1) % n];
            if (uses[i] > 0) {  // viz: door
                used++;
                if (before == 0) blocks++;
            }
            if ((uses[i] + before) % 2 != 0) odd++;
        }
        if (blocks > 1 || odd > 2) return 0;
        if (odd == 2) return 2;
        if (used == 0 || used == n) return n;
        return used + 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] uses = new int[n];
        for (int i = 0; i < n; i++) uses[i] = in.nextInt();
        System.out.println(countNights(n, uses));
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
