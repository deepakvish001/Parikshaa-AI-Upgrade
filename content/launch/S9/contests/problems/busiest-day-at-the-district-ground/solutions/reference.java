import java.io.*;
import java.util.*;

public class Main {
    // p: the gaps of the athletes. Return {day, number of athletes} for days 1..d.
    static int[] busiestDay(int n, int d, int[] p) {
        int[] same = new int[d + 1];
        int[] here = new int[d + 1];
        for (int g : p)
            if (g <= d) same[g]++;
        for (int g = 1; g <= d; g++) {
            if (same[g] == 0) continue;
            for (int day = g; day <= d; day += g) here[day] += same[g];  // viz: add
        }
        int best = 1;
        for (int day = 2; day <= d; day++)
            if (here[day] > here[best]) best = day;
        return new int[] {best, here[best]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), d = in.nextInt();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        int[] answer = busiestDay(n, d, p);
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
