import java.io.*;
import java.util.*;

public class Main {
    static int findRoot(int[] root, int x) {
        while (root[x] != x) {
            root[x] = root[root[x]];
            x = root[x];
        }
        return x;
    }

    // link i goes from from[i] to to[i]. Return the position of the link to remove.
    static int extraLink(int n, int[] from, int[] to) {
        int[] into = new int[n + 1];
        int[] root = new int[n + 1];
        for (int s = 0; s <= n; s++) {
            into[s] = -1;
            root[s] = s;
        }
        int first = -1, second = -1;
        for (int i = 0; i < n; i++) {
            if (into[to[i]] >= 0) {
                first = into[to[i]];
                second = i;
            } else {
                into[to[i]] = i;
            }
        }
        for (int i = 0; i < n; i++) {
            if (i == second) continue;
            int a = findRoot(root, from[i]), b = findRoot(root, to[i]);
            if (a == b) return first >= 0 ? first : i;
            root[b] = a;  // viz: join
        }
        return second;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] from = new int[n];
        int[] to = new int[n];
        for (int i = 0; i < n; i++) {
            from[i] = in.nextInt();
            to[i] = in.nextInt();
        }
        int i = extraLink(n, from, to);
        System.out.println(from[i] + " " + to[i]);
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
