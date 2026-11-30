import java.io.*;
import java.util.*;

public class Main {
    // Is b equal to a rotated left by k? Check b[i] == a[(i + k) % n] box by box.
    static boolean matchesAt(int[] a, int[] b, int k) {
        int n = a.length;
        for (int i = 0; i < n; i++) {
            if (b[i] != a[(i + k) % n])
                return false;  // viz: miss
        }
        return true;  // viz: match
    }

    // The smallest k >= 0 with b = a rotated left by k, or -1 if there is none.
    static int findRotation(int[] a, int[] b) {
        int n = a.length;
        for (int k = 0; k < n; k++) {
            if (matchesAt(a, b, k)) return k;
        }
        return -1;  // viz: none
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] a = new int[n], b = new int[n];
            for (int i = 0; i < n; i++) a[i] = in.nextInt();
            for (int i = 0; i < n; i++) b[i] = in.nextInt();
            int k = findRotation(a, b);
            if (k == -1) out.append("NO");
            else out.append("YES ").append(k);
            out.append('\n');
        }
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
