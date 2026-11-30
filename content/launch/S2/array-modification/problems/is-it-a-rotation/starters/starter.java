import java.io.*;
import java.util.*;

public class Main {
    // Return true if b is a rotated left by k: b[i] == a[(i + k) % n] for every i.
    static boolean matchesAt(int[] a, int[] b, int k) {
        // TODO: your code here
        return false;
    }

    // Return the smallest k >= 0 with b = a rotated left by k, or -1 if there is none.
    // Tip: try every k with matchesAt.
    static int findRotation(int[] a, int[] b) {
        // TODO: your code here
        return -1;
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
