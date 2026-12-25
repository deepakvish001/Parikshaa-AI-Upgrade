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

    // events[i] is {t, x, y}; y is 0 for types 3 and 4. Return {size, groups} per type 4.
    static List<int[]> groupLedger(int n, int[][] events) {
        int top = n + 1 + events.length;
        int[] parent = new int[top];
        int[] members = new int[top];
        int[] node = new int[n + 1];
        for (int i = 0; i < top; i++) parent[i] = i;
        for (int i = 1; i <= n; i++) {
            members[i] = 1;
            node[i] = i;
        }
        int used = n + 1;
        int groups = n;
        List<int[]> answers = new ArrayList<>();
        for (int[] e : events) {
            int t = e[0], x = e[1];
            int a = root(parent, node[x]);
            if (t == 1) {
                int b = root(parent, node[e[2]]);
                if (a != b) {
                    if (members[a] < members[b]) {
                        int hold = a;
                        a = b;
                        b = hold;
                    }
                    parent[b] = a;
                    members[a] += members[b];
                    groups--;
                }
            } else if (t == 2) {
                int b = root(parent, node[e[2]]);
                if (a != b) {
                    members[a]--;
                    if (members[a] == 0) groups--;
                    node[x] = used++;
                    parent[node[x]] = b;
                    members[b]++;
                }
            } else if (t == 3) {
                if (members[a] > 1) {
                    members[a]--;
                    node[x] = used++;
                    members[node[x]] = 1;
                    groups++;
                }
            } else {
                answers.add(new int[] {members[a], groups});
            }
            a = root(parent, node[x]);  // viz: event
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] events = new int[q][3];
        for (int[] e : events) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
            if (e[0] <= 2) e[2] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int[] row : groupLedger(n, events)) out.append(row[0]).append(' ').append(row[1]).append('\n');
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
