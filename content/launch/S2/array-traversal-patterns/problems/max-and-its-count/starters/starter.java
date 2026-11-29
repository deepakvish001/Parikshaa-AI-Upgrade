import java.io.*;
import java.util.*;

public class Main {
    static class MaxCount {
        int value;
        int count;

        MaxCount(int value, int count) {
            this.value = value;
            this.count = count;
        }
    }

    // Return the biggest value in a, and how many times it appears.
    static MaxCount maxAndItsCount(int[] a) {
        // TODO: your code here
        return new MaxCount(0, 0);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        MaxCount r = maxAndItsCount(a);
        System.out.println(r.value + " " + r.count);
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
