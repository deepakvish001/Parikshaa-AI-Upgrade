import java.io.*;
import java.util.*;

public class Main {
    static long wantedStretches(String s, long x, long y, long z) {
        long[] w = {x, y, z};
        int r = 0;
        while (w[r] == 0) r++;
        int g = r == 0 ? 1 : 0, h = r == 2 ? 1 : 2;
        long[] count = new long[3];
        HashMap<String, Long> seen = new HashMap<>();
        seen.put("0,0", 1L);
        long total = 0;
        for (int i = 0; i < s.length(); i++) {
            char letter = s.charAt(i);
            count[letter == 'O' ? 0 : letter == 'A' ? 1 : 2]++;
            String key = (count[g] * w[r] - count[r] * w[g]) + "," + (count[h] * w[r] - count[r] * w[h]);
            long times = seen.getOrDefault(key, 0L);
            total += times;  // viz: match
            seen.put(key, times + 1);
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long x = in.nextLong(), y = in.nextLong(), z = in.nextLong();
        System.out.println(wantedStretches(in.next(), x, y, z));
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
