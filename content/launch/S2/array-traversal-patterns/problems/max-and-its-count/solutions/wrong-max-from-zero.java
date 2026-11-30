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

    // Wrong: best and count start at 0 and the loop starts at box 0. If every day is a loss,
    // no value is bigger than 0 or equal to it, so the answer stays "0 0", a value that is not in a.
    static MaxCount maxAndItsCount(int[] a) {
        int n = a.length;
        int best = 0;
        int count = 0;
        for (int i = 0; i < n; i++) {
            if (a[i] > best) {
                best = a[i];
                count = 1;
            } else if (a[i] == best) {
                count++;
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
