import java.io.*;
import java.util.*;

public class Main {
    // Start from boxes 0 and 1: the bigger is first, the other is second.
    // A repeat of the top score is a different player, so it can be second.
    static long topTwoSum(long[] a) {
        int n = a.length;
        long first = a[0], second = a[1];
        if (a[1] > a[0]) {
            first = a[1];
            second = a[0];
        }
        for (int i = 2; i < n; i++) {
            if (a[i] > first) {  // viz: look
                second = first;
                first = a[i];  // viz: new-top
            } else if (a[i] > second) {
                second = a[i];  // viz: new-second
            }
        }
        return first + second;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(topTwoSum(a));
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
