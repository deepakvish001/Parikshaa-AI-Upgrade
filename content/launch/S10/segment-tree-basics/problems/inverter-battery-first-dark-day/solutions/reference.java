import java.io.*;
import java.util.*;

public class Main {
    static long[] total, low;

    static void pull(int v) {
        int a = 2 * v, b = a + 1;
        total[v] = total[a] + total[b];
        low[v] = Math.min(low[a], total[a] + low[b]);
    }

    // events[i] = {type, a, b}. Return the answers of type 2.
    static List<Integer> darkDays(int[] change, int[][] events) {
        int n = change.length, size = 1;
        while (size < n) size *= 2;
        total = new long[2 * size];
        low = new long[2 * size];
        for (int i = 0; i < n; i++) total[size + i] = low[size + i] = change[i];
        for (int v = size - 1; v > 0; v--) pull(v);
        List<Integer> answers = new ArrayList<>();
        for (int[] e : events) {
            if (e[0] == 1) {
                int v = size + e[1] - 1;
                total[v] = low[v] = e[2];
                for (v /= 2; v > 0; v /= 2) pull(v);  // viz: pull
                continue;
            }
            long charge = e[2];
            int v = size + e[1] - 1, found = -1;
            while (true) {
                if (charge + low[v] < 0) {
                    while (v < size) {
                        v *= 2;
                        if (charge + low[v] >= 0) {
                            charge += total[v];
                            v++;
                        }
                    }
                    found = v - size + 1;
                    break;
                }
                charge += total[v];  // viz: skip
                while (v % 2 == 1) v /= 2;
                if (v == 0) break;
                v++;
            }
            answers.add(found);  // viz: tell
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] change = new int[n];
        for (int i = 0; i < n; i++) change[i] = in.nextInt();
        int[][] events = new int[q][3];
        for (int[] e : events)
            for (int k = 0; k < 3; k++) e[k] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int a : darkDays(change, events)) sb.append(a).append('\n');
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
