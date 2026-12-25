import java.io.*;
import java.util.*;

public class Main {
    // roads[i] = {a, b} is road i + 1; a call is {1, e, 0} or {2, u, v}. Return one answer for each question.
    static List<Boolean> canDrive(int n, int[][] roads, int[][] calls) {
        int m = roads.length;
        int[] first = new int[n + 2];
        for (int[] road : roads) first[road[0] + 1]++;
        for (int a = 1; a <= n + 1; a++) first[a] += first[a - 1];
        int[] fill = first.clone();
        int[] order = new int[m], to = new int[m];
        for (int e = 0; e < m; e++) {
            order[fill[roads[e][0]]++] = e;
            to[e] = roads[e][1];
        }
        boolean[] opened = new boolean[m];
        Arrays.fill(opened, true);
        long[] when = new long[m], reach = new long[n + 1];
        List<Boolean> answers = new ArrayList<>();
        int at = 0;
        while (at < calls.length) {
            for (int e = 0; e < m; e++) when[e] = opened[e] ? -1L : 0;
            Arrays.fill(reach, 0);
            int[] goals = new int[64];
            int asked = 0;
            while (at < calls.length && asked < 64) {
                int[] call = calls[at++];
                if (call[0] == 1) {
                    opened[call[1] - 1] ^= true;
                    when[call[1] - 1] ^= -1L << asked;
                } else {
                    reach[call[1]] |= 1L << asked;
                    goals[asked++] = call[2];
                }
            }
            for (int a = 1; a <= n; a++) {
                if (reach[a] == 0) continue;
                for (int i = first[a]; i < first[a + 1]; i++) {
                    int e = order[i];
                    reach[to[e]] |= reach[a] & when[e];  // viz: pass
                }
            }
            for (int i = 0; i < asked; i++) answers.add((reach[goals[i]] >> i & 1) == 1);
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] roads = new int[m][2];
        for (int[] road : roads) {
            road[0] = in.nextInt();
            road[1] = in.nextInt();
        }
        int[][] calls = new int[q][3];
        for (int[] call : calls) {
            call[0] = in.nextInt();
            call[1] = in.nextInt();
            if (call[0] == 2) call[2] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (boolean yes : canDrive(n, roads, calls)) out.append(yes ? "YES\n" : "NO\n");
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
