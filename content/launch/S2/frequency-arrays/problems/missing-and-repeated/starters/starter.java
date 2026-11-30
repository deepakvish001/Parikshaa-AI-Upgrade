import java.io.*;
import java.util.*;

public class Main {
    static class RepeatedMissing {
        int repeated;
        int missing;

        RepeatedMissing(int repeated, int missing) {
            this.repeated = repeated;
            this.missing = missing;
        }
    }

    // The values of a are the numbers 1..n, except that one number appears twice
    // and one number is missing. Return the repeated one and the missing one.
    static RepeatedMissing repeatedAndMissing(int[] a) {
        // TODO: your code here
        return new RepeatedMissing(0, 0);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        RepeatedMissing r = repeatedAndMissing(a);
        System.out.println(r.repeated + " " + r.missing);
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
