import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest time.
    static double spreadTime(int[] pos, int[] speed, int gap) {
        int slow = 1000;
        for (int v : speed) {
            slow = Math.min(slow, v);  // viz: courier
        }
        double low = 0, high = ((double) pos.length * gap + pos[pos.length - 1] - pos[0]) / slow + 1;
        for (int it = 0; it < 70; it++) {
            double mid = (low + high) / 2, last = -1e18;
            boolean ok = true;
            for (int i = 0; i < pos.length && ok; i++) {
                double move = speed[i] * mid;
                last = Math.max(last + gap, pos[i] - move);
                if (last > pos[i] + move) ok = false;
            }
            if (ok) high = mid;
            else low = mid;
        }
        return low > 0 ? high : 0;  // viz: done
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), gap = in.nextInt();
        int[] pos = new int[n], speed = new int[n];
        for (int i = 0; i < n; i++) pos[i] = in.nextInt();
        for (int i = 0; i < n; i++) speed[i] = in.nextInt();
        System.out.println(String.format(java.util.Locale.US, "%.9f", spreadTime(pos, speed, gap)));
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
