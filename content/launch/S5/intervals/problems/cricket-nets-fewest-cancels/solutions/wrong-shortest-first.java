import java.io.*;
import java.util.*;

// Wrong: keeps the shortest sessions first (each one if it does not clash with the sessions kept so far).
// A short session in the middle can clash with two longer sessions that could both have been kept.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[][] b = new int[n][2];
            for (int i = 0; i < n; i++) {
                b[i][0] = in.nextInt();
                b[i][1] = in.nextInt();
            }
            Arrays.sort(b, (x, y) -> Integer.compare(x[1] - x[0], y[1] - y[0]));
            TreeMap<Integer, Integer> kept = new TreeMap<>();  // start -> end of kept sessions
            int cancelled = 0;
            for (int[] s : b) {
                Map.Entry<Integer, Integer> before = kept.floorEntry(s[0]);
                Map.Entry<Integer, Integer> after = kept.ceilingEntry(s[0]);
                boolean clash = (before != null && before.getValue() > s[0]) || (after != null && after.getKey() < s[1]);
                if (clash) cancelled++;
                else kept.put(s[0], s[1]);
            }
            out.append(cancelled).append('\n');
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
