import java.io.*;
import java.util.*;

public class Main {
    static boolean enough(long c, long s, int[] demand) {
        long sold = 0;
        for (long day = 1; day <= demand.length; day++) {
            sold = Math.max(sold, (day - s) * c);
            sold += demand[(int) day - 1];
            if (sold > day * c) return false;
        }
        return true;
    }

    static long smallestBatch(int s, int[] demand) {
        long low = 0, high = 0;
        for (int x : demand) high = Math.max(high, x);
        while (low < high) {
            long mid = (low + high) / 2;
            if (enough(mid, s, demand)) {  // viz: try
                high = mid;  // viz: lower
            } else {
                low = mid + 1;  // viz: raise
            }
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int s = in.nextInt();
        int[] demand = new int[n];
        for (int i = 0; i < n; i++) demand[i] = in.nextInt();
        System.out.println(smallestBatch(s, demand));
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
