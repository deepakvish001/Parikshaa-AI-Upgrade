import java.io.*;
import java.util.*;

public class Main {
    static long countStretches(String s, int x, int y, int z) {
        long buys = 0, sells = 0, refunds = 0;
        HashMap<Long, Long> seen = new HashMap<>();
        seen.put(0L, 1L);
        long total = 0;
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (ch == 'B') buys++;
            else if (ch == 'S') sells++;
            else refunds++;
            long key = (y * buys - x * sells) * 1000000007L + (z * sells - y * refunds);
            long before = seen.getOrDefault(key, 0L);
            total += before; // viz: step
            seen.put(key, before + 1);
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int x = in.nextInt();
        int y = in.nextInt();
        int z = in.nextInt();
        String s = in.next();
        System.out.println(countStretches(s, x, y, z));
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
