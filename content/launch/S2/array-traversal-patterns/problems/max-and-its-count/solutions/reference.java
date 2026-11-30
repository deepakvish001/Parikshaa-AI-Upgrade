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

    // Start from box 0: it is the best so far and has been seen once.
    // A new best starts its count again at 1; an equal value adds 1.
    static MaxCount maxAndItsCount(int[] a) {
        int n = a.length;
        int best = a[0];
        int count = 1;
        for (int i = 1; i < n; i++) {
            if (a[i] > best) {
                best = a[i];
                count = 1;  // viz: new-max
            } else if (a[i] == best) {
                count++;  // viz: same-max
            }
        }
        return new MaxCount(best, count);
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
