import java.io.*;
import java.util.*;

public class Main {
    static final int B = 320, T = 100000;
    // events[j] = {type, a, b}. Return the answers of the questions.
    static List<Integer> countFlashes(int[][] events) {
        int[][] small = new int[B + 1][B + 1];
        int[] second = new int[T + 1];
        List<int[]> lamps = new ArrayList<>();
        List<Integer> out = new ArrayList<>();
        for (int[] e : events) {
            int kind = e[0], a = e[1], b = e[2];
            if (kind == 3) {
                int total = second[a];
                for (int p = 1; p <= B; p++) total += small[p][a % p];
                out.add(total);  // viz: ask
                continue;
            }
            int p, r, step = 1;
            if (kind == 1) { p = a; r = b; lamps.add(new int[] {p, r}); }
            else { p = lamps.get(a - 1)[0]; r = lamps.get(a - 1)[1]; step = -1; }
            if (p <= B) small[p][r] += step;  // viz: small
            else
                for (int s = r; s <= T; s += p) second[s] += step;  // viz: large
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[][] events = new int[q][3];
        for (int[] e : events) for (int k = 0; k < 3; k++) e[k] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int x : countFlashes(events)) sb.append(x).append('\n');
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
