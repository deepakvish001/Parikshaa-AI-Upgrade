import java.io.*;
import java.util.*;

public class Main {
    static int unvisitedFrom(int[] skip, int x) {
        while (skip[x] != x) x = skip[x] = skip[skip[x]];
        return x;
    }

    static void refresh(int[] tree, int node) {
        for (node /= 2; node > 0; node /= 2) tree[node] = Math.max(tree[2 * node], tree[2 * node + 1]);
    }

    // The drum of village i is heard in l[i]..r[i] (index 0 is not used). Return {parties, biggest}.
    static int[] drumGroups(int n, int[] l, int[] r) {
        int[] skip = new int[n + 2], finished = new int[n], work = new int[n + 1];
        for (int x = 0; x < n + 2; x++) skip[x] = x;
        int done = 0, depth = 0;
        for (int start = 1; start <= n; start++) {
            if (unvisitedFrom(skip, start) != start) continue;
            skip[start] = start + 1;
            work[depth++] = start;
            while (depth > 0) {
                int u = work[depth - 1];
                int v = unvisitedFrom(skip, l[u]);
                if (v <= r[u]) {
                    skip[v] = v + 1;
                    work[depth++] = v;
                } else {
                    finished[done++] = u;
                    depth--;
                }
            }
        }
        int[] upto = new int[n + 1], byLeft = new int[n], place = new int[n + 1], at = new int[n + 1];
        for (int i = 1; i <= n; i++) upto[l[i]]++;
        for (int x = 1; x <= n; x++) upto[x] += upto[x - 1];
        for (int i = 1; i <= n; i++) {
            int p = upto[l[i] - 1] + at[l[i]]++;
            byLeft[p] = i;
            place[i] = p;
        }
        int leaves = 1;
        while (leaves < n) leaves *= 2;
        int[] tree = new int[2 * leaves];
        for (int p = 0; p < n; p++) tree[leaves + p] = r[byLeft[p]];
        for (int node = leaves - 1; node > 0; node--) tree[node] = Math.max(tree[2 * node], tree[2 * node + 1]);
        boolean[] taken = new boolean[n + 1];
        int[] todo = new int[n + 1];
        int parties = 0, biggest = 0;
        for (int k = n - 1; k >= 0; k--) {
            int start = finished[k];
            if (taken[start]) continue;
            taken[start] = true;
            tree[leaves + place[start]] = 0;
            refresh(tree, leaves + place[start]);
            parties++;
            int size = 0, held = 0;
            todo[held++] = start;
            while (held > 0) {
                int x = todo[--held];
                size++;  // viz: join
                while (tree[1] >= x) {
                    int node = 1;
                    while (node < leaves) {
                        node *= 2;
                        if (tree[node] < x) node++;
                    }
                    if (node - leaves >= upto[x]) break;
                    int i = byLeft[node - leaves];
                    taken[i] = true;
                    tree[node] = 0;
                    refresh(tree, node);
                    todo[held++] = i;
                }
            }
            biggest = Math.max(biggest, size);
        }
        return new int[] {parties, biggest};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] l = new int[n + 1], r = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            l[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        int[] answer = drumGroups(n, l, r);
        System.out.println(answer[0] + " " + answer[1]);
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
