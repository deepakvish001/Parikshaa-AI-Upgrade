import java.io.*;
import java.util.*;

public class Main {
    static long countStretches(int[] a, long target) {
        List<HashMap<Long, Integer>> seen = List.of(new HashMap<>(), new HashMap<>());
        seen.get(0).put(0L, 1);
        long q = 0, total = 0;
        for (int r = 1; r <= a.length; r++) {
            q = a[r - 1] - q;
            total += seen.get(r % 2).getOrDefault(q - target, 0);
            total += seen.get(1 - r % 2).getOrDefault(target - q, 0);  // viz: judge
            seen.get(r % 2).merge(q, 1, Integer::sum);
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long target = in.nextLong();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(countStretches(a, target));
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
