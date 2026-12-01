import java.io.*;
import java.util.*;

// Right greedy, wrong loop bound: it runs i up to n - 1 instead of n - 2 and does not stop when the layer
// already reaches the last stone, so when a layer ends exactly on the last stone it counts 1 jump too many
// (and for n = 1 it counts 1 jump instead of 0).
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        long jumps = 0, end = 0, far = 0;
        for (int i = 0; i < n; i++) {
            far = Math.max(far, i + a[i]);
            if (i == end) {
                if (far <= i && i < n - 1) {
                    System.out.println(-1);
                    return;
                }
                jumps++;
                end = far;
            }
        }
        System.out.println(jumps);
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
