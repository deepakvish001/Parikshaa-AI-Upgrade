import java.io.*;
import java.util.*;

public class Main {
    static int common(int a, int b) {
        while (b != 0) {
            int t = a % b;
            a = b;
            b = t;
        }
        return a;
    }

    // events[i] = {type, a, b}. Return the answers of type 2.
    static List<Integer> billingUnits(int[] reading, int[][] events) {
        int n = reading.length;
        int[] a = reading.clone();
        int size = Math.max(1, n - 1);
        int[] tree = new int[2 * size];
        for (int k = 0; k + 1 < n; k++) tree[size + k] = Math.abs(a[k + 1] - a[k]);
        for (int v = size - 1; v > 0; v--) tree[v] = common(tree[2 * v], tree[2 * v + 1]);
        List<Integer> answers = new ArrayList<>();
        for (int[] e : events) {
            int x = e[1], y = e[2];
            if (e[0] == 1) {
                a[x - 1] = y;
                for (int k = x - 2; k <= x - 1; k++) {
                    if (k < 0 || k >= n - 1) continue;
                    int v = size + k;
                    tree[v] = Math.abs(a[k + 1] - a[k]);
                    for (v /= 2; v > 0; v /= 2) tree[v] = common(tree[2 * v], tree[2 * v + 1]);  // viz: up
                }
                continue;
            }
            int g = 0;
            for (int lo = size + x - 1, hi = size + y - 1; lo < hi; lo /= 2, hi /= 2) {
                if ((lo & 1) == 1) g = common(g, tree[lo++]);
                if ((hi & 1) == 1) g = common(g, tree[--hi]);
            }
            answers.add(g);  // viz: tell
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] reading = new int[n];
        for (int i = 0; i < n; i++) reading[i] = in.nextInt();
        int[][] events = new int[q][3];
        for (int[] e : events)
            for (int k = 0; k < 3; k++) e[k] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int a : billingUnits(reading, events)) sb.append(a).append('\n');
        System.out.print(sb);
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
