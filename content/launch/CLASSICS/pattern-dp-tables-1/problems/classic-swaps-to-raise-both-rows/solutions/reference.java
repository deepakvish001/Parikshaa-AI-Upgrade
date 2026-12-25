import java.io.*;
import java.util.*;

public class Main {
    // Return the fewest swaps, or -1.
    static int minSwaps(int n, int[] front, int[] back) {
        final int INF = 1000000000;
        int keep = 0, swapped = 1;
        for (int i = 1; i < n; i++) {
            int newKeep = INF, newSwap = INF;
            if (front[i] > front[i - 1] && back[i] > back[i - 1]) {
                newKeep = keep;
                newSwap = swapped + 1;
            }
            if (front[i] > back[i - 1] && back[i] > front[i - 1]) {
                newKeep = Math.min(newKeep, swapped);
                newSwap = Math.min(newSwap, keep + 1);
            }
            keep = newKeep; swapped = newSwap;  // viz: place
        }
        int best = Math.min(keep, swapped);
        return best < INF ? best : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] front = new int[n];
        int[] back = new int[n];
        for (int i = 0; i < n; i++) front[i] = in.nextInt();
        for (int i = 0; i < n; i++) back[i] = in.nextInt();
        System.out.println(minSwaps(n, front, back));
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
