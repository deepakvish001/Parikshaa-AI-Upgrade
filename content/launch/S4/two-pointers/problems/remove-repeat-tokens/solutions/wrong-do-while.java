import java.io.*;
import java.util.*;

// Mistake: forgets n = 1. The do-while body runs at least once, so with a single token it reads
// a[1], which does not exist: ArrayIndexOutOfBoundsException.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        int k = 1;
        int fast = 1;
        do {
            if (a[fast] != a[k - 1]) a[k++] = a[fast];
            fast++;
        } while (fast < n);
        StringBuilder out = new StringBuilder();
        out.append(k).append('\n');
        for (int i = 0; i < k; i++) {
            if (i > 0) out.append(' ');
            out.append(a[i]);
        }
        System.out.println(out);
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
