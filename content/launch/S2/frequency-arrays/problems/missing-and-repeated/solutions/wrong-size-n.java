import java.io.*;
import java.util.*;

public class Main {
    // Wrong: makes only n boxes, 0 to n - 1. The roll number n has no box, so cnt[n]
    // throws ArrayIndexOutOfBoundsException (in the counting loop, or in the walk v <= n).
    static int[] repeatedAndMissing(int[] a) {
        int n = a.length;
        int[] cnt = new int[n];
        for (int i = 0; i < n; i++) cnt[a[i]]++;
        int repeated = 0, missing = 0;
        for (int v = 1; v <= n; v++) {
            if (cnt[v] == 2) repeated = v;
            else if (cnt[v] == 0) missing = v;
        }
        return new int[] {repeated, missing};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] r = repeatedAndMissing(a);
        System.out.println(r[0] + " " + r[1]);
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
