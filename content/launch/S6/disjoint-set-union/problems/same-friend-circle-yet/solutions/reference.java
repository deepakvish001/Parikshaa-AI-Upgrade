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

    // events[i] is {t, a, b}. Return "yes"/"no" for each question.
    static List<String> sameCircle(int n, int[][] events) {
        int[] parent = new int[n + 1];
        int[] size = new int[n + 1];
        for (int i = 0; i <= n; i++) {
            parent[i] = i;
            size[i] = 1;
        }
        List<String> answers = new ArrayList<>();
        for (int[] e : events) {
            int ra = root(parent, e[1]), rb = root(parent, e[2]);
            if (e[0] == 1) {
                if (ra != rb) {
                    if (size[ra] < size[rb]) {
                        int hold = ra;
                        ra = rb;
                        rb = hold;
                    }
                    parent[rb] = ra;
                    size[ra] += size[rb];
                }
                rb = root(parent, e[2]);  // viz: join
            } else {
                answers.add(ra == rb ? "yes" : "no");  // viz: ask
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] events = new int[q][3];
        for (int[] e : events) for (int k = 0; k < 3; k++) e[k] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (String s : sameCircle(n, events)) out.append(s).append('\n');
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
