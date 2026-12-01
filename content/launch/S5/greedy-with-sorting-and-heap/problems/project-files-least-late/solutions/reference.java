import java.io.*;
import java.util.*;

public class Main {
    // One file at a time, from hour 0, no breaks. A file that ends at hour T is late by max(0, T - due).
    // Exchange argument: the file with the earlier due hour should go first, so sort by due hour.
    static long leastLateness(long[] hours, long[] due) {
        int n = hours.length;
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (x, y) -> Long.compare(due[x], due[y]));
        long clock = 0, worst = 0;
        for (int i : order) {
            long p = hours[i], d = due[i];
            clock += p;  // viz: work
            long late = clock - d;
            worst = Math.max(worst, late);  // viz: late
        }
        return worst;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long[] hours = new long[n], due = new long[n];
            for (int i = 0; i < n; i++) {
                hours[i] = in.nextLong();
                due[i] = in.nextLong();
            }
            out.append(leastLateness(hours, due)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
