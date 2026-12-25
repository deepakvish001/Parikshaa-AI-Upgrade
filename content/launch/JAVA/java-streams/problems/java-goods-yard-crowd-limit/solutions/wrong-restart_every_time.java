import java.io.*;
import java.util.*;
import java.util.stream.*;

public class Main {
    static long[] firstCrowded(int[] d, long cap) {
        long now = 0, best = 0;
        for (int i = 0; i < d.length; i++) {
            now = IntStream.rangeClosed(0, i).mapToLong(j -> d[j]).reduce(0L, (s, x) -> Math.max(0, s + x));
            best = Math.max(best, now);
            if (now > cap) return new long[] {i + 1, best};
        }
        return new long[] {-1, best};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long cap = in.nextLong();
        int[] d = new int[n];
        for (int i = 0; i < n; i++) d[i] = in.nextInt();
        long[] answer = firstCrowded(d, cap);
        System.out.println(answer[0] + " " + answer[1]);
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
