import java.io.*;
import java.util.*;

public class Main {
    static long[] urnReport(int c, int s, int[] add, int[] ask) {
        long level = s, spilled = 0, missed = 0;
        for (int i = 0; i < add.length; i++) {
            level += add[i];  // viz: pour
            if (level > c) {
                spilled += level - c;
                level = c;
            }
            level -= ask[i];  // viz: ask
            if (level < 0) {
                missed -= level;
                level = 0;
            }
        }
        return new long[] {spilled, missed};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), c = in.nextInt(), s = in.nextInt();
        int[] add = new int[n], ask = new int[n];
        for (int i = 0; i < n; i++) add[i] = in.nextInt();
        for (int i = 0; i < n; i++) ask[i] = in.nextInt();
        long[] answer = urnReport(c, s, add, ask);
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
