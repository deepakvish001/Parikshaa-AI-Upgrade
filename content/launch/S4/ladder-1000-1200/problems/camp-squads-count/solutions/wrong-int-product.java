import java.io.*;
import java.util.*;

// Mistake: keeps the squad size and the skill in int, so size * skill is an int product that
// overflows past 2^31 - 1 before it is compared with the long x.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long x = in.nextLong();
            List<Integer> list = new ArrayList<>(n);
            for (int i = 0; i < n; i++) list.add(in.nextInt());
            list.sort(Collections.reverseOrder());
            int squads = 0, size = 0;
            for (int i = 0; i < n; i++) {
                int v = list.get(i);
                size++;
                if (size * v >= x) {
                    squads++;
                    size = 0;
                }
            }
            out.append(squads).append('\n');
        }
        System.out.print(out);
    }
}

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
