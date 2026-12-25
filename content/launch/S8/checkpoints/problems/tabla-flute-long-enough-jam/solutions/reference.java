import java.io.*;
import java.util.*;

public class Main {
    // meera[i] and irfan[j] are {s, e}. Return {jams, minutes}.
    static long[] jamTime(int[][] meera, int[][] irfan, int need) {
        int i = 0, j = 0;
        long jams = 0, total = 0;
        while (i < meera.length && j < irfan.length) {
            int common = Math.min(meera[i][1], irfan[j][1]) - Math.max(meera[i][0], irfan[j][0]);
            if (common >= need) {  // viz: pair
                jams++;
                total += common;
            }
            if (meera[i][1] < irfan[j][1]) i++;
            else j++;
        }
        return new long[] {jams, total};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), need = in.nextInt();
        int[][] a = new int[n][2], b = new int[m][2];
        for (int[] p : a) { p[0] = in.nextInt(); p[1] = in.nextInt(); }
        for (int[] p : b) { p[0] = in.nextInt(); p[1] = in.nextInt(); }
        long[] answer = jamTime(a, b, need);
        System.out.println(answer[0] + " " + answer[1]);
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
