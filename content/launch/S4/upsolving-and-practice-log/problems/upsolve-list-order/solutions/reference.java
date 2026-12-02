import java.io.*;
import java.util.*;

public class Main {
    static String solveOne(int n, int[] d, String s) {
        // hard = the largest difficulty among the solved problems; -1 when nothing was solved.
        int hard = -1;
        for (int i = 0; i < n; i++) {
            if (s.charAt(i) == '1' && d[i] > hard) {
                hard = d[i];  // viz: hard
            }
        }
        // The unsolved problems in (difficulty, letter) order; i is the letter's position.
        List<int[]> rest = new ArrayList<>();
        for (int i = 0; i < n; i++)
            if (s.charAt(i) == '0') rest.add(new int[] {d[i], i});
        rest.sort((a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        StringBuilder pick = new StringBuilder();
        int above = 0;
        for (int[] p : rest) {
            int di = p[0], i = p[1];
            if (di <= hard) {  // not harder than something you solved: you should have had it
                pick.append(pick.length() == 0 ? "" : " ").append((char) ('A' + i));  // viz: missed
            } else if (above < 2) {  // the next 2 above your best
                pick.append(pick.length() == 0 ? "" : " ").append((char) ('A' + i));
                above++;  // viz: next
            }
        }
        return pick.length() == 0 ? "none" : pick.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] d = new int[n];
            for (int i = 0; i < n; i++) d[i] = in.nextInt();
            String s = in.next();
            out.append(solveOne(n, d, s)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers and words fast. You only call in.nextInt() / in.nextLong() / in.next().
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
