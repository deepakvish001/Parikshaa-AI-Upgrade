import java.io.*;
import java.util.*;

public class Main {
    // Return, for each value in need, how many jumps light at least that many marks.
    static long[] countJumps(long n, long[] need) {
        ArrayList<long[]> pairs = new ArrayList<>();
        pairs.add(new long[] {1, 1});
        long rest = n;
        for (long p = 2; p * p <= rest; p++) {
            if (rest % p != 0) continue;
            int old = pairs.size();
            long power = 1;
            while (rest % p == 0) {
                rest /= p;
                long step = power * p - power;
                power *= p;
                for (int i = 0; i < old; i++) pairs.add(new long[] {pairs.get(i)[0] * power, pairs.get(i)[1] * step});
            }
        }
        if (rest > 1) {
            int old = pairs.size();
            for (int i = 0; i < old; i++) pairs.add(new long[] {pairs.get(i)[0] * rest, pairs.get(i)[1] * (rest - 1)});
        }
        pairs.sort((x, y) -> Long.compare(x[0], y[0]));
        int size = pairs.size();
        long[] marks = new long[size];
        long[] tail = new long[size + 1];
        for (int i = size - 1; i >= 0; i--) {
            marks[i] = pairs.get(i)[0];
            tail[i] = tail[i + 1] + pairs.get(i)[1];  // viz: add
        }
        long[] out = new long[need.length];
        for (int j = 0; j < need.length; j++) {
            int at = Arrays.binarySearch(marks, need[j]);
            out[j] = tail[at >= 0 ? at : -at - 1];  // viz: ask
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        int q = in.nextInt();
        long[] need = new long[q];
        for (int i = 0; i < q; i++) need[i] = in.nextLong();
        StringBuilder sb = new StringBuilder();
        for (long v : countJumps(n, need)) sb.append(sb.length() > 0 ? " " : "").append(v);
        System.out.println(sb);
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
