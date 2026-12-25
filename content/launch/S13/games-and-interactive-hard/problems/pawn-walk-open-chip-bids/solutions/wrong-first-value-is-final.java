import java.io.*;
import java.util.*;

public class Main {
    // Arrow i goes from a[i] to b[i]. Return the n answers.
    static int[] fewestChips(int n, int m, int t, int[] a, int[] b) {
        List<List<Integer>> outOf = new ArrayList<>(), into = new ArrayList<>();
        for (int v = 0; v <= n; v++) {
            outOf.add(new ArrayList<>());
            into.add(new ArrayList<>());
        }
        for (int i = 0; i < m; i++) {
            outOf.get(a[i]).add(b[i]);
            into.get(b[i]).add(a[i]);
        }
        int hopeless = t + 1;
        int[] need = new int[n + 1], told = new int[n + 1], low = new int[n + 1], high = new int[n + 1], atHigh = new int[n + 1];
        for (int v = 0; v <= n; v++) {
            need[v] = told[v] = low[v] = high[v] = hopeless;
            atHigh[v] = outOf.get(v).size();
        }
        boolean[] waiting = new boolean[n + 1];
        need[n] = 0;
        ArrayDeque<Integer> line = new ArrayDeque<>();
        line.add(n);
        while (!line.isEmpty()) {
            int to = line.poll();
            waiting[to] = false;
            int old = told[to];
            told[to] = need[to];  // viz: take
            for (int square : into.get(to)) {
                if (square == n) continue;
                low[square] = Math.min(low[square], told[to]);
                if (old == high[square] && --atHigh[square] == 0) {
                    high[square] = 0;
                    for (int v : outOf.get(square)) {
                        if (told[v] > high[square]) {
                            high[square] = told[v];
                            atHigh[square] = 0;
                        }
                        if (told[v] == high[square]) atHigh[square]++;
                    }
                }
                int chips = (low[square] + high[square]) / 2;
                if (need[square] == hopeless && chips < hopeless) {
                    need[square] = chips;
                    if (!waiting[square]) {
                        waiting[square] = true;
                        line.add(square);
                    }
                }
            }
        }
        int[] answer = new int[n];
        for (int v = 1; v <= n; v++) answer[v - 1] = need[v] <= t ? need[v] : -1;
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), t = in.nextInt();
        int[] a = new int[m], b = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : fewestChips(n, m, t, a, b)) out.append(out.length() > 0 ? " " : "").append(x);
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
