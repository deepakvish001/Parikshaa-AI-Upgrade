import java.io.*;
import java.util.*;

public class Main {
    // a holds size values in non-decreasing order, plus one free box at the end.
    // Shift every value bigger than x one box right, from the end, then put x in the hole.
    static int insertInSorted(int[] a, int size, int x) {
        int i = size - 1;
        while (i >= 0 && a[i] > x) {
            a[i + 1] = a[i];  // viz: shift
            i--;
        }
        a[i + 1] = x;  // viz: place
        return i + 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int x = in.nextInt();
        int[] a = new int[n + 1];  // one free box at the end
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int p = insertInSorted(a, n, x);
        StringBuilder out = new StringBuilder();
        out.append(p + 1).append('\n');
        for (int i = 0; i <= n; i++) {
            if (i > 0) out.append(' ');
            out.append(a[i]);
        }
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
