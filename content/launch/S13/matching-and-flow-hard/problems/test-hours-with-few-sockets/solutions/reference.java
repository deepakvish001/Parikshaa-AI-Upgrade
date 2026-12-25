import java.io.*;
import java.util.*;

public class Main {
    static int[] left, right, hour, load;
    static int[][] at;

    static int[] chain(int node, int p, int q) {
        int[] path = new int[at.length + 1];
        int n = 0;
        int t = at[node][p];
        while (t >= 0) {
            path[n++] = t;
            node = left[t] + right[t] - node;
            int keep = p;
            p = q;
            q = keep;
            t = at[node][p];
        }
        return Arrays.copyOf(path, n);
    }

    static void turn(int[] path, int p, int q) {
        for (int t : path) {
            at[left[t]][hour[t]] = -1;
            at[right[t]][hour[t]] = -1;
            load[hour[t]]--;
        }
        for (int t : path) {
            hour[t] = p + q - hour[t];
            at[left[t]][hour[t]] = t;
            at[right[t]][hour[t]] = t;
            load[hour[t]]++;
        }
    }

    static int freeHour(int node) {
        int h = 1;
        while (at[node][h] != -1) h++;
        return h;
    }

    // Test i needs chemist u[i] and machine v[i]. Fill plan[i] with its hour and return the hours.
    static int planTests(int a, int b, int k, int[] u, int[] v, int[] plan) {
        int total = u.length, nodes = a + b;
        left = new int[total];
        right = new int[total];
        int[] degree = new int[nodes];
        int hours = (total + k - 1) / k;
        for (int i = 0; i < total; i++) {
            left[i] = u[i] - 1;
            right[i] = a + v[i] - 1;
            hours = Math.max(hours, Math.max(++degree[left[i]], ++degree[right[i]]));
        }
        at = new int[nodes][hours + 1];
        for (int[] row : at) Arrays.fill(row, -1);
        hour = plan;
        load = new int[hours + 1];
        for (int i = 0; i < total; i++) {
            int p = freeHour(left[i]), q = freeHour(right[i]);
            if (at[right[i]][p] != -1) turn(chain(right[i], p, q), p, q);
            hour[i] = p;
            at[left[i]][p] = i;
            at[right[i]][p] = i;
            load[p]++;  // viz: place
        }
        int q = 1;
        for (int p = 1; p <= hours; p++) {
            while (load[p] > k) {
                while (load[q] >= k) q++;
                for (int node = 0; node < nodes; node++) {
                    if (at[node][p] < 0 || at[node][q] != -1) continue;
                    int[] path = chain(node, p, q);
                    if (path.length % 2 == 1) {
                        turn(path, p, q);  // viz: move
                        if (load[p] == k || load[q] == k) break;
                    }
                }
            }
        }
        return hours;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int a = in.nextInt(), b = in.nextInt(), e = in.nextInt(), k = in.nextInt();
        int[] u = new int[e], v = new int[e], plan = new int[e];
        for (int i = 0; i < e; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        out.append(planTests(a, b, k, u, v, plan)).append('\n');
        for (int i = 0; i < e; i++) out.append(plan[i]).append(i + 1 < e ? ' ' : '\n');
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
