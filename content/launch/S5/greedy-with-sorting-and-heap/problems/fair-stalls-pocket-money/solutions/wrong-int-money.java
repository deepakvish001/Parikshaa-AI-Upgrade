import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the right regret greedy, but the money is an int. With 10^9 rupees at the start
    // and a few big prizes the money passes 2147483647, wraps to a negative number, and the
    // code undoes stops that were fine.
    static int mostStops(int money, int[] gains) {
        PriorityQueue<Integer> taken = new PriorityQueue<>();
        int stops = 0;
        for (int g : gains) {
            money += g;
            stops += 1;
            if (g < 0) taken.add(g);
            if (money < 0 && !taken.isEmpty()) {
                money -= taken.poll();
                stops -= 1;
            }
        }
        return stops;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int m = in.nextInt();
            int[] gains = new int[n];
            for (int i = 0; i < n; i++) gains[i] = in.nextInt();
            out.append(mostStops(m, gains)).append('\n');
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
