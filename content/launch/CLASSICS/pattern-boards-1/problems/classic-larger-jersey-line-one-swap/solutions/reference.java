import java.io.*;
import java.util.*;

public class Main {
    // Change a into the new line; a has at least one number.
    static int[] oneSwapDown(int[] a) {
        int n = a.length;
        int i = n - 2;
        while (i >= 0 && a[i] <= a[i + 1]) {
            i--;  // viz: back
        }
        if (i < 0) return a;
        int best = i + 1;
        for (int j = i + 1; j < n; j++) {
            if (a[j] < a[i] && a[j] > a[best]) best = j;  // viz: look
        }
        int keep = a[i];
        a[i] = a[best];
        a[best] = keep;
        return a;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : oneSwapDown(a)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
