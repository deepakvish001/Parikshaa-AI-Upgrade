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

    // entries[i] is {t, a, b}. Return one number for each entry with t = 3.
    static List<Long> fundLedger(int n, int[][] entries) {
        int[] parent = new int[n + 1];
        int[] size = new int[n + 1];
        for (int i = 0; i <= n; i++) {
            parent[i] = i;
            size[i] = 1;
        }
        long[] box = new long[n + 1];
        List<Long> answers = new ArrayList<>();
        for (int[] e : entries) {
            int ra = root(parent, e[1]);
            if (e[0] == 1) {
                int rb = root(parent, e[2]);
                if (ra != rb) {
                    if (size[ra] < size[rb]) {
                        int hold = ra;
                        ra = rb;
                        rb = hold;
                    }
                    parent[rb] = ra;
                    size[ra] += size[rb];
                    box[ra] += box[rb];
                }
            } else if (e[0] == 2) {
                box[ra] += e[2];
            } else if (box[ra] >= e[2]) {
                box[ra] -= e[2];
                answers.add(box[ra]);
            } else {
                answers.add(-1L);
            }
            ra = root(parent, e[1]);  // viz: entry
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] entries = new int[q][3];
        for (int[] e : entries) for (int k = 0; k < 3; k++) e[k] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long x : fundLedger(n, entries)) out.append(x).append('\n');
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
