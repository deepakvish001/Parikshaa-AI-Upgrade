import java.io.*;
import java.util.*;

public class Main {
    static int findGroup(int[] group, int x) {
        while (group[x] != x) {
            group[x] = group[group[x]];
            x = group[x];
        }
        return x;
    }

    static int[] heaviestLoads(int n, int[][] roads, int[][] questions) {
        int total = 2 * n;
        int[] group = new int[total], size = new int[total], limit = new int[total];
        int[][] jumps = new int[16][total];
        int[] above = jumps[0];
        for (int i = 0; i < total; i++) {
            group[i] = above[i] = i;
            size[i] = 1;
        }
        Arrays.sort(roads, (a, b) -> Integer.compare(b[2], a[2]));
        int fresh = n;
        for (int[] e : roads) {
            int a = findGroup(group, e[0] - 1), b = findGroup(group, e[1] - 1);
            if (a != b) {
                group[a] = group[b] = above[a] = above[b] = fresh;  // viz: merge
                size[fresh] = size[a] + size[b];
                limit[fresh] = e[2];
                fresh++;
            }
        }
        for (int j = 1; j < 16; j++)
            for (int x = 0; x < total; x++) jumps[j][x] = jumps[j - 1][jumps[j - 1][x]];
        int[] answers = new int[questions.length];
        for (int i = 0; i < questions.length; i++) {
            int x = questions[i][0] - 1, k = questions[i][1];
            for (int j = 15; j >= 0; j--)
                if (size[jumps[j][x]] < k) x = jumps[j][x];
            answers[i] = above[x] != x ? limit[above[x]] : -1;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] roads = new int[m][3];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < 3; j++) roads[i][j] = in.nextInt();
        int[][] questions = new int[q][2];
        for (int i = 0; i < q; i++) {
            questions[i][0] = in.nextInt();
            questions[i][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : heaviestLoads(n, roads, questions)) out.append(x).append('\n');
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
