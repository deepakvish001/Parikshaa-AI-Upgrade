import java.io.*;
import java.util.*;

public class Main {
    static class RunInfo {
        int length;
        int value;

        RunInfo(int length, int value) {
            this.length = length;
            this.value = value;
        }
    }

    // Return the length of the longest block of equal neighbours, and its value.
    // On a tie, use the block that comes first.
    static RunInfo longestSameRun(int[] a) {
        // TODO: your code here
        return new RunInfo(0, 0);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        RunInfo r = longestSameRun(a);
        System.out.println(r.length + " " + r.value);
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
