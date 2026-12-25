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

    static List<Integer>[] near;
    static int[] parent, size, head, tail, next, answer;
    static boolean[] standing;

    static void stand(int tower, int when) {
        standing[tower] = true;
        for (int other : near[tower]) {
            if (!standing[other]) continue;
            int a = root(parent, tower), b = root(parent, other);
            if (a == b) continue;
            int control = root(parent, 1);
            if (a == control || b == control) {
                for (int t = head[a == control ? b : a]; t != 0; t = next[t]) answer[t] = when;
            }
            if (size[a] < size[b]) {
                int hold = a;
                a = b;
                b = hold;
            }
            parent[b] = a;
            size[a] += size[b];
            next[tail[a]] = head[b];
            tail[a] = tail[b];
        }
    }

    // cables[i] is {a, b}, falls holds the fallen towers in order. Return n numbers.
    @SuppressWarnings("unchecked")
    static int[] lostAfter(int n, int[][] cables, int[] falls) {
        near = new List[n + 1];
        parent = new int[n + 1];
        size = new int[n + 1];
        head = new int[n + 1];
        tail = new int[n + 1];
        next = new int[n + 1];
        answer = new int[n + 1];
        standing = new boolean[n + 1];
        for (int t = 0; t <= n; t++) {
            near[t] = new ArrayList<>();
            parent[t] = head[t] = tail[t] = t;
            size[t] = 1;
        }
        for (int[] c : cables) {
            near[c[0]].add(c[1]);
            near[c[1]].add(c[0]);
        }
        boolean[] gone = new boolean[n + 1];
        for (int t : falls) gone[t] = true;
        answer[1] = -1;
        for (int t = 1; t <= n; t++) {
            if (!gone[t]) stand(t, -1);
        }
        for (int k = falls.length; k >= 1; k--) {
            int tower = falls[k - 1];
            stand(tower, k);  // viz: undo
        }
        return Arrays.copyOfRange(answer, 1, n + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), d = in.nextInt();
        int[][] cables = new int[m][2];
        for (int[] c : cables) {
            c[0] = in.nextInt();
            c[1] = in.nextInt();
        }
        int[] falls = new int[d];
        for (int i = 0; i < d; i++) falls[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : lostAfter(n, cables, falls)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
