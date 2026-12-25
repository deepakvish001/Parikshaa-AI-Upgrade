import java.io.*;
import java.util.*;

public class Main {
    // h[0..n-1] are the hardnesses, tests[j] = {l, r}, 1-based. Return the answers.
    static long[] leastStart(int[] h, int[][] tests) {
        int n = h.length, q = tests.length;
        long[] need = new long[q], gained = new long[q];
        int[] before = new int[n + 1];  // before[i]: rocks of this group among the first i
        for (int low = 1; low <= 1000000; low *= 2) {
            int[] group = new int[n];
            long[] total = new long[n + 1];
            int many = 0;
            for (int i = 0; i < n; i++) {
                if (h[i] >= low && h[i] < 2 * low) {
                    group[many] = h[i];
                    total[many + 1] = total[many] + h[i];
                    many++;
                }
                before[i + 1] = many;
            }
            int[][] smallest = new int[18][];
            smallest[0] = group;
            for (int t = 1; (1 << t) <= many; t++) {
                int half = 1 << (t - 1);
                smallest[t] = new int[many - 2 * half + 1];
                for (int i = 0; i < smallest[t].length; i++) smallest[t][i] = Math.min(smallest[t - 1][i], smallest[t - 1][i + half]);
            }
            for (int j = 0; j < q; j++) {
                int a = before[tests[j][0] - 1], b = before[tests[j][1]];
                if (a == b) continue;
                int t = 31 - Integer.numberOfLeadingZeros(b - a);
                long first = Math.min(smallest[t][a], smallest[t][b - (1 << t)]);
                need[j] = Math.max(need[j], first - gained[j]);  // viz: group
                gained[j] += total[b] - total[a];
            }
        }
        return need;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        int[][] tests = new int[q][2];
        for (int[] t : tests) {
            t[0] = in.nextInt();
            t[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long a : leastStart(h, tests)) out.append(a).append('\n');
        System.out.print(out);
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
