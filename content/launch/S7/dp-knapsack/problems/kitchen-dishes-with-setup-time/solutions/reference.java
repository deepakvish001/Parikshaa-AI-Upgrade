import java.io.*;
import java.util.*;

public class Main {
    static int bestEarning(int n, int M, int[] setup, int[] cook, int[] pay) {
        int[] best = new int[M + 1];
        for (int i = 0; i < n; i++) {
            int s = setup[i], t = cook[i];
            int[] use = new int[M + 1];
            Arrays.fill(use, -1);
            for (int time = t; time <= M; time++) {
                int top = use[time - t];
                if (time >= s + t && best[time - s - t] > top) top = best[time - s - t];
                if (top >= 0) use[time] = top + pay[i];
            }
            for (int time = 0; time <= M; time++) if (use[time] > best[time]) best[time] = use[time];  // viz: dish
        }
        return best[M];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int M = in.nextInt();
        int[] setup = new int[n], cook = new int[n], pay = new int[n];
        for (int i = 0; i < n; i++) {
            setup[i] = in.nextInt();
            cook[i] = in.nextInt();
            pay[i] = in.nextInt();
        }
        System.out.println(bestEarning(n, M, setup, cook, pay));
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
