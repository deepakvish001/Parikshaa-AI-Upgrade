import java.io.*;
import java.util.*;

public class Main {
    // Wrong: shifts correctly but forgets size--, so it returns the old size. main prints n
    // values, and the last box still holds an old copy of the last fare.
    static int deleteAt(int[] a, int size, int p) {
        int pos = p - 1;
        for (int i = pos; i < size - 1; i++) {
            a[i] = a[i + 1];
        }
        return size;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int p = in.nextInt();
        int newSize = deleteAt(a, n, p);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < newSize; i++) {
            if (i > 0) out.append(' ');
            out.append(a[i]);
        }
        System.out.println(out);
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
