import java.io.*;
import java.util.*;

public class Main {
    static int minSlabs(int n) {
        int r = (int) Math.sqrt(n);
        if (r * r == n) return 1;
        for (int s = 1; s * s <= n; s++) {
            int rest = n - s * s;
            int t = (int) Math.sqrt(rest);
            if (t * t == rest) return 2;
        }
        return n % 8 == 7 ? 4 : 3;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(minSlabs(in.nextInt()));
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
