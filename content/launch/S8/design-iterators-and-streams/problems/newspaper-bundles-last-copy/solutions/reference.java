import java.io.*;
import java.util.*;

public class Main {
    static class NewsBundles {
        private final long[] left;
        private final int[] editions;
        private int front = 0;
        NewsBundles(long[] counts, int[] editions) {
            this.left = counts.clone();
            this.editions = editions;
        }
        int hand(long x) {
            while (front < left.length && left[front] < x) {
                x -= left[front];
                front++;  // viz: skip
            }
            if (front == left.length) return -1;
            left[front] -= x;
            return editions[front];  // viz: cut
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        long[] counts = new long[n];
        int[] editions = new int[n];
        for (int i = 0; i < n; i++) {
            counts[i] = in.nextLong();
            editions[i] = in.nextInt();
        }
        NewsBundles agent = new NewsBundles(counts, editions);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) out.append(agent.hand(in.nextLong())).append('\n');
        System.out.print(out);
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
