import java.io.*;
import java.util.*;

public class Main {
    // Keeps value[from .. from + size - 1] sorted from large to small and drops the smallest.
    static void offer(int[] value, int[] who, int from, int size, int x, int child) {
        if (x <= value[from + size - 1]) return;
        int i = from + size - 1;
        while (i > from && value[i - 1] < x) {
            value[i] = value[i - 1];
            who[i] = who[i - 1];
            i--;
        }
        value[i] = x;
        who[i] = child;
    }

    // Road i joins u[i] and v[i]. Return n - 1 answers, one for each road.
    static int[] worstTrips(int n, int[] u, int[] v) {
        int[] head = new int[n + 1], next = new int[2 * n], to = new int[2 * n];
        int edges = 0;
        for (int i = 0; i < n - 1; i++) {
            to[++edges] = v[i];
            next[edges] = head[u[i]];
            head[u[i]] = edges;
            to[++edges] = u[i];
            next[edges] = head[v[i]];
            head[v[i]] = edges;
        }
        int[] parent = new int[n + 1], order = new int[n];
        order[0] = 1;
        for (int at = 0, size = 1; at < size; at++) {
            int x = order[at];
            for (int e = head[x]; e != 0; e = next[e])
                if (to[e] != parent[x]) {
                    parent[to[e]] = x;
                    order[size++] = to[e];
                }
        }
        int[] arm = new int[3 * n + 3], armOf = new int[3 * n + 3];
        int[] inner = new int[2 * n + 2], innerOf = new int[2 * n + 2];
        int[] longIn = new int[n + 1];
        for (int at = n - 1; at >= 1; at--) {
            int c = order[at], p = parent[c];
            longIn[c] = Math.max(inner[2 * c], arm[3 * c] + arm[3 * c + 1]);
            offer(arm, armOf, 3 * p, 3, arm[3 * c] + 1, c);  // viz: below
            offer(inner, innerOf, 2 * p, 2, longIn[c], c);
        }
        int[] upArm = new int[n + 1], upLong = new int[n + 1];
        for (int at = 1; at < n; at++) {
            int c = order[at], p = parent[c];
            int first = upArm[p], second = 0;
            for (int i = 3 * p; i < 3 * p + 3; i++) {
                if (armOf[i] == c) continue;
                if (arm[i] > first) {
                    second = first;
                    first = arm[i];
                } else if (arm[i] > second) {
                    second = arm[i];
                }
            }
            upArm[c] = first + 1;
            int other = innerOf[2 * p] != c ? inner[2 * p] : inner[2 * p + 1];
            upLong[c] = Math.max(upLong[p], Math.max(other, first + second));  // viz: above
        }
        int[] answer = new int[n - 1];
        for (int i = 0; i < n - 1; i++) {
            int c = parent[u[i]] == v[i] ? u[i] : v[i];
            int one = longIn[c], two = upLong[c];
            answer[i] = Math.max(Math.max(one, two), (one + 1) / 2 + (two + 1) / 2 + 1);
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] u = new int[n - 1], v = new int[n - 1];
        for (int i = 0; i < n - 1; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        int[] answer = worstTrips(n, u, v);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n - 1; i++) out.append(answer[i]).append(i + 2 == n ? '\n' : ' ');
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
