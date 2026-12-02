import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long x = in.nextLong();
            // Sorted as objects (a merge sort): never Arrays.sort on a primitive array here.
            List<Long> list = new ArrayList<>(n);
            for (int i = 0; i < n; i++) list.add(in.nextLong());
            list.sort(Collections.reverseOrder());
            // Strongest first: the player just added is the weakest of the squad being built.
            long squads = 0, size = 0;  // size * v can reach 2 * 10^14: 64 bits
            for (int i = 0; i < n; i++) {
                long v = list.get(i);
                size++;  // viz: join
                if (size * v >= x) {
                    squads++;
                    size = 0;  // viz: squad
                }
            }
            out.append(squads).append('\n');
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
