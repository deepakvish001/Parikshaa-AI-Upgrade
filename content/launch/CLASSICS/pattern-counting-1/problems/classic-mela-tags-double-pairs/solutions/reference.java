import java.io.*;
import java.util.*;

public class Main {
    static boolean canPairAll(int[] tags) {
        HashMap<Long, Integer> left = new HashMap<>();
        for (int x : tags) left.merge((long) x, 1, Integer::sum);
        long[] order = new long[tags.length];
        for (int i = 0; i < tags.length; i++) order[i] = Math.abs((long) tags[i]) * 2 + (tags[i] < 0 ? 1 : 0);
        Arrays.sort(order);
        for (long key : order) {
            long x = (key & 1) == 1 ? -(key >> 1) : key >> 1;
            if (left.get(x) == 0) continue;  // viz: look
            left.merge(x, -1, Integer::sum);
            if (left.getOrDefault(2 * x, 0) == 0) return false;
            left.merge(2 * x, -1, Integer::sum);
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] tags = new int[n];
        for (int i = 0; i < n; i++) tags[i] = in.nextInt();
        System.out.println(canPairAll(tags) ? "YES" : "NO");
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
