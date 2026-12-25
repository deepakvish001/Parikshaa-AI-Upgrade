import java.io.*;
import java.util.*;

public class Main {
    static int below(int[] t, int i) {
        int best = 0;
        for (i--; i > 0; i &= i - 1) best = Math.max(best, t[i]);
        return best;
    }

    static void put(int[] t, int i, int length) {
        for (; i < t.length; i += i & -i) t[i] = Math.max(t[i], length);
    }

    // a[0..n-1] are the sales. Return the most days that can be picked.
    static int longestRise(int n, long d, long[] a) {
        long[] values = new long[2 * n];
        for (int i = 0; i < n; i++) {
            values[2 * i] = a[i];
            values[2 * i + 1] = a[i] + d;
        }
        Arrays.sort(values);
        int size = 0;
        for (long v : values)
            if (size == 0 || values[size - 1] != v) values[size++] = v;
        int[] before = new int[size + 1], inside = new int[size + 1], after = new int[size + 1];
        int answer = 0;
        for (int i = 0; i < n; i++) {
            int low = Arrays.binarySearch(values, 0, size, a[i]) + 1;
            int high = Arrays.binarySearch(values, 0, size, a[i] + d) + 1;
            int first = below(before, low) + 1;
            int second = Math.max(below(before, high), below(inside, high)) + 1;
            int third = Math.max(below(inside, low), below(after, low)) + 1;
            put(before, low, first);
            put(inside, high, second);
            put(after, low, third);
            answer = Math.max(answer, Math.max(first, Math.max(second, third)));  // viz: day
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long d = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(longestRise(n, d, a));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
