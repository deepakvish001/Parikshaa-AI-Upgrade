import java.io.*;
import java.util.*;

public class Main {
    // a has the n trays in order. Return the number of stretches Gauri wins.
    static long goodStretches(int n, int[] a) {
        int[] seen = new int[1 << 20];
        seen[0] = 1;
        int prefix = 0, run = 0;
        long total = 0;
        for (int i = 0; i < n; i++) {
            prefix ^= a[i];
            run = a[i] == 1 ? run + 1 : 0;
            total += i + 1 - seen[prefix] - run % 2;  // viz: day
            seen[prefix]++;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(goodStretches(n, a));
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
