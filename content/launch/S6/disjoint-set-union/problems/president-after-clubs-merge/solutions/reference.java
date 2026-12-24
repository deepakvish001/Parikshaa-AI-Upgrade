import java.io.*;
import java.util.*;

public class Main {
    static int root(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    // news[i] is {1, a, b}, {2, x, 0} or {3, x, 0}. Return the answer of each type 2.
    static List<Integer> presidents(int n, int[][] news) {
        int[] parent = new int[n + 1];
        int[] size = new int[n + 1];
        int[] boss = new int[n + 1];
        for (int i = 0; i <= n; i++) {
            parent[i] = i;
            size[i] = 1;
            boss[i] = i;
        }
        List<Integer> answers = new ArrayList<>();
        for (int[] e : news) {
            int ra = root(parent, e[1]);
            if (e[0] == 1) {
                int rb = root(parent, e[2]);
                if (ra != rb) {
                    if (size[rb] > size[ra] || (size[rb] == size[ra] && boss[rb] < boss[ra])) {
                        int hold = ra;
                        ra = rb;
                        rb = hold;
                    }
                    parent[rb] = ra;
                    size[ra] += size[rb];
                }
            } else if (e[0] == 2) {
                answers.add(boss[ra]);
            } else {
                boss[ra] = e[1];
            }
            ra = root(parent, e[1]);  // viz: news
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] news = new int[q][3];
        for (int[] e : news) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
            if (e[0] == 1) e[2] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : presidents(n, news)) out.append(x).append('\n');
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
