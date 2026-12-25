import java.io.*;
import java.util.*;

public class Main {
    // Return {the earliest most crowded day, the number of students on it}.
    static int[] busiestDay(int d, int[] a) {
        int[] same = new int[d + 1];
        int[] washers = new int[d + 1];
        for (int v : a) same[v]++;
        for (int v = 1; v <= d; v++) {
            int here = same[v];
            if (here == 0) continue;
            for (int day = v; day <= d; day += v) {
                washers[day] += here;  // viz: add
            }
        }
        int best = 1;
        for (int day = 2; day <= d; day++)
            if (washers[day] > washers[best]) best = day;
        return new int[] {best, washers[best]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), d = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] answer = busiestDay(d, a);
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
