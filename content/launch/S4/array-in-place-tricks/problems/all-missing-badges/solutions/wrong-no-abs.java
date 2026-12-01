import java.io.*;
import java.util.*;

// Mistake: reads v = a[i] without Math.abs. Once a cell has been marked negative, a later read
// gives a negative v, and a[v - 1] is outside the array: ArrayIndexOutOfBoundsException.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) {
            int v = a[i];
            if (a[v - 1] > 0) a[v - 1] = -a[v - 1];
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (a[i] > 0) {
                if (out.length() > 0) out.append(' ');
                out.append(i + 1);
            }
        }
        if (out.length() == 0) out.append("NONE");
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
