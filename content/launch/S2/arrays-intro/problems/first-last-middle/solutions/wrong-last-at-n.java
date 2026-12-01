import java.io.*;
import java.util.*;

public class Main {
    static int firstMark(int[] a) {
        return a[0];
    }

    // Wrong: "the array has n marks, so the last one is a[n]". The boxes are 0..n - 1,
    // so a[n] does not exist and Java throws ArrayIndexOutOfBoundsException.
    static int lastMark(int[] a) {
        int n = a.length;
        return a[n];
    }

    static int middleMark(int[] a) {
        int n = a.length;
        return a[(n - 1) / 2];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = in.nextInt();
            out.append(firstMark(a)).append(' ').append(lastMark(a)).append(' ').append(middleMark(a)).append('\n');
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
