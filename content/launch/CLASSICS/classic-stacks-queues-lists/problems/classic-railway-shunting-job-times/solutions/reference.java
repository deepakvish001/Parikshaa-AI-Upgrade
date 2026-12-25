import java.io.*;
import java.util.*;

public class Main {
    // kinds[i] is true for a start line. Return the own time of each job 0..n-1.
    static long[] selfTimes(int n, int[] ids, boolean[] kinds, int[] times) {
        long[] total = new long[n];
        int[] running = new int[ids.length];
        int size = 0;
        long last = 0;
        for (int i = 0; i < ids.length; i++) {
            long t = times[i];
            if (kinds[i]) {
                if (size > 0) total[running[size - 1]] += t - last;
                running[size++] = ids[i];  // viz: push
                last = t;
            } else {
                total[running[--size]] += t + 1 - last;  // viz: pop
                last = t + 1;
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] ids = new int[m];
        int[] times = new int[m];
        boolean[] kinds = new boolean[m];
        for (int i = 0; i < m; i++) {
            ids[i] = in.nextInt();
            kinds[i] = in.next().equals("start");
            times[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long x : selfTimes(n, ids, kinds, times)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
