import java.io.*;
import java.util.*;

public class Main {
    // Return the coupling time of every wagon, -1 if never.
    static double[] couplingTimes(int[] pos, int[] speed) {
        int n = pos.length;
        double[] ans = new double[n];
        int[] st = new int[n];
        int top = 0;
        for (int i = n - 1; i >= 0; i--) {
            ans[i] = -1;
            while (top > 0) {
                int j = st[top - 1];
                if (speed[i] > speed[j]) {
                    double t = (double) (pos[j] - pos[i]) / (speed[i] - speed[j]);
                    if (ans[j] < 0 || t < ans[j]) {
                        ans[i] = t;  // viz: meet
                        break;
                    }
                }
                top--;  // viz: drop
            }
            st[top++] = i;  // viz: push
        }
        return ans;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] pos = new int[n];
        int[] speed = new int[n];
        for (int i = 0; i < n; i++) {
            pos[i] = in.nextInt();
            speed[i] = in.nextInt();
        }
        double[] times = couplingTimes(pos, speed);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            if (times[i] < 0) out.append(-1);
            else {
                long micro = Math.round(times[i] * 1e6);
                String tail = String.valueOf(1000000 + micro % 1000000);
                out.append(micro / 1000000).append('.').append(tail, 1, 7);
            }
        }
        System.out.println(out);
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
