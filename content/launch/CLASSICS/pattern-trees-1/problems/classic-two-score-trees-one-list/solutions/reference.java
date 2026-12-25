import java.io.*;
import java.util.*;

public class Main {
    static int pushLeft(int[] path, int size, int[] left, int u) {
        while (u != 0) {
            path[size++] = u;
            u = left[u];
        }
        return size;
    }

    // Index 0 is unused; node 1 is the root if the tree has a node. Return all keys in order.
    static int[] mergedScores(int[] key1, int[] left1, int[] right1, int[] key2, int[] left2, int[] right2) {
        int[] one = new int[key1.length];
        int[] two = new int[key2.length];
        int s = pushLeft(one, 0, left1, key1.length > 1 ? 1 : 0);
        int t = pushLeft(two, 0, left2, key2.length > 1 ? 1 : 0);
        int[] out = new int[key1.length + key2.length - 2];
        int at = 0;
        while (s > 0 || t > 0) {
            if (s > 0 && (t == 0 || key1[one[s - 1]] <= key2[two[t - 1]])) {
                int u = one[--s];
                out[at++] = key1[u];
                s = pushLeft(one, s, left1, right1[u]);  // viz: one
            } else {
                int u = two[--t];
                out[at++] = key2[u];
                t = pushLeft(two, t, left2, right2[u]);  // viz: two
            }
        }
        return out;
    }

    static void build(int[] key, int[] left, int[] right) {
        int[] path = new int[key.length];
        int size = 0;
        for (int i = 1; i < key.length; i++) {
            if (size > 0) {
                if (key[i] < key[path[size - 1]]) {
                    left[path[size - 1]] = i;
                } else {
                    int above = path[--size];
                    while (size > 0 && key[path[size - 1]] < key[i]) above = path[--size];
                    right[above] = i;
                }
            }
            path[size++] = i;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] key1 = new int[n + 1];
        int[] left1 = new int[n + 1];
        int[] right1 = new int[n + 1];
        for (int i = 1; i <= n; i++) key1[i] = in.nextInt();
        int m = in.nextInt();
        int[] key2 = new int[m + 1];
        int[] left2 = new int[m + 1];
        int[] right2 = new int[m + 1];
        for (int i = 1; i <= m; i++) key2[i] = in.nextInt();
        build(key1, left1, right1);
        build(key2, left2, right2);
        int[] out = mergedScores(key1, left1, right1, key2, left2, right2);
        StringBuilder text = new StringBuilder();
        for (int i = 0; i < out.length; i++) text.append(i > 0 ? " " : "").append(out[i]);
        System.out.println(text);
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
