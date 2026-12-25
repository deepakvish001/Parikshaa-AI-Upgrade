import java.io.*;
import java.util.*;

public class Main {
    static long[] countShows(int m, int a, int b, long[][] queries) {
        java.util.ArrayList<java.util.ArrayList<Integer>> positions = new java.util.ArrayList<>();
        for (int i = 0; i < m; i++) positions.add(new java.util.ArrayList<>());
        int x = a, y = b, period = 0;
        do {
            positions.get(x).add(period);
            period++;
            int z = (x + y) % m;  // viz: step
            x = y;
            y = z;
        } while (x != a || y != b);
        long[] answers = new long[queries.length];
        for (int i = 0; i < queries.length; i++) {
            int t = (int) queries[i][2];
            java.util.ArrayList<Integer> spots = positions.get(t);
            answers[i] = upTo(spots, period, queries[i][1]) - upTo(spots, period, queries[i][0] - 1);
        }
        return answers;
    }

    static long upTo(java.util.ArrayList<Integer> spots, int period, long n) {
        long rest = n % period;
        int low = 0, high = spots.size();
        while (low < high) {
            int mid = (low + high) / 2;
            if (spots.get(mid) < rest) low = mid + 1;
            else high = mid;
        }
        return n / period * spots.size() + low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int a = in.nextInt();
        int b = in.nextInt();
        int q = in.nextInt();
        long[][] queries = new long[q][3];
        for (long[] one : queries) for (int j = 0; j < 3; j++) one[j] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (long v : countShows(m, a, b, queries)) out.append(v).append('\n');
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
