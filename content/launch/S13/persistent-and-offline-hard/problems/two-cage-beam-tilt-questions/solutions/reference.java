import java.io.*;
import java.util.*;

public class Main {
    static int size;
    static long[] reach;

    // reach[p * size + s]: the tilts at the cut that are joined with tilt s at point p
    static void step(int from, int to, int weight) {
        int a = from * size, b = to * size;
        for (int s = 0; s < size; s++) {
            long m = 0;
            if (s >= weight) m |= reach[a + s - weight];
            if (s + weight < size) m |= reach[a + s + weight];
            reach[b + s] = m;
        }
    }

    static void solve(int lo, int hi, List<Integer> ids, int k, int[] w, int[][] plans, int[] answer) {
        if (ids.isEmpty()) return;
        int cut = (lo + hi) / 2;
        List<Integer> here = new ArrayList<>(), left = new ArrayList<>(), right = new ArrayList<>();
        for (int j : ids) {
            if (plans[j][1] < cut) left.add(j);
            else if (plans[j][0] - 1 > cut) right.add(j);
            else here.add(j);
        }
        for (int s = 0; s < size; s++) reach[cut * size + s] = 1L << s;
        for (int p = cut - 1; p >= lo; p--) {
            step(p + 1, p, w[p]);  // viz: left
        }
        for (int p = cut + 1; p <= hi; p++) {
            step(p - 1, p, w[p - 1]);  // viz: right
        }
        for (int j : here) {
            long start = reach[(plans[j][0] - 1) * size + plans[j][2] + k];
            int finish = plans[j][1] * size;
            for (int d = 0; d <= k && answer[j] < 0; d++) {
                if ((reach[finish + k + d] & start) != 0 || (reach[finish + k - d] & start) != 0) answer[j] = d;
            }
        }
        solve(lo, cut - 1, left, k, w, plans, answer);
        solve(cut + 1, hi, right, k, w, plans, answer);
    }

    // w[0..n-1] are the weights, plans[j] is {l, r, x}. Return the answers.
    static int[] smallestTilt(int n, int k, int[] w, int[][] plans) {
        size = 2 * k + 1;
        reach = new long[(n + 1) * size];
        int[] answer = new int[plans.length];
        Arrays.fill(answer, -1);
        List<Integer> ids = new ArrayList<>();
        for (int j = 0; j < plans.length; j++) ids.add(j);
        solve(0, n, ids, k, w, plans, answer);
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt(), k = in.nextInt();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        int[][] plans = new int[q][3];
        for (int[] p : plans) for (int i = 0; i < 3; i++) p[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int a : smallestTilt(n, k, w, plans)) out.append(a).append('\n');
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
