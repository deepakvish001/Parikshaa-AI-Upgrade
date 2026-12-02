import java.io.*;
import java.util.*;

// Mistake (misread): takes the difficulty of the LAST solved letter as "the hardest you solved",
// as if the problems of a contest always grow harder from A on. When an earlier solved problem is
// harder, the line between "missed" and "next" is drawn too low.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] d = new int[n];
            for (int i = 0; i < n; i++) d[i] = in.nextInt();
            String s = in.next();
            int hard = -1;
            for (int i = 0; i < n; i++) if (s.charAt(i) == '1') hard = d[i];
            List<int[]> rest = new ArrayList<>();
            for (int i = 0; i < n; i++) if (s.charAt(i) == '0') rest.add(new int[] {d[i], i});
            rest.sort((a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
            StringBuilder pick = new StringBuilder();
            int above = 0;
            for (int[] p : rest) {
                boolean take = false;
                if (p[0] <= hard) take = true;
                else if (above < 2) { take = true; above++; }
                if (take) pick.append(pick.length() == 0 ? "" : " ").append((char) ('A' + p[1]));
            }
            out.append(pick.length() == 0 ? "none" : pick.toString()).append('\n');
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
