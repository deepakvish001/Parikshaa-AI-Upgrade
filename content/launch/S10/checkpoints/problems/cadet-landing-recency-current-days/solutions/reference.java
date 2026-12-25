import java.io.*;
import java.util.*;

public class Main {
    // days: the landing days in any order. Return the number of current days.
    static long currentDays(int k, int w, int[] days) {
        Arrays.sort(days);
        long total = 0, counted = 0;
        for (int i = 0; i + k <= days.length; i++) {
            long start = Math.max((long) days[i + k - 1], counted + 1);
            long end = (long) days[i] + w - 1;
            if (start <= end) {  // viz: group
                total += end - start + 1;
                counted = end;
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int w = in.nextInt();
        int[] days = new int[n];
        for (int i = 0; i < n; i++) days[i] = in.nextInt();
        System.out.println(currentDays(k, w, days));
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
