import java.io.*;
import java.util.*;

public class Main {
    static int[] ratingsWithoutOne(int start, int[] perf) {
        int n = perf.length, real = start, size = 0;
        int[] parent = new int[n], value = new int[n], active = new int[n];
        int[] holder = new int[4001], stamp = new int[4001];
        Arrays.fill(stamp, -1);
        for (int i = 0; i < n; i++) parent[i] = i;
        for (int i = 0; i < n; i++) {
            int p = perf[i], kept = 0;
            for (int j = 0; j < size; j++) {
                int node = active[j];
                int v = (3 * value[node] + p) / 4;
                if (stamp[v] == i) {
                    parent[node] = holder[v];
                } else {
                    value[node] = v;
                    stamp[v] = i;
                    holder[v] = node;
                    active[kept++] = node;
                }
            }
            if (stamp[real] == i) {
                parent[i] = holder[real];
            } else {
                value[i] = real;
                active[kept++] = i;
            }
            size = kept;
            real = (3 * real + p) / 4;  // viz: race
        }
        int[] answer = new int[n];
        for (int i = 0; i < n; i++) {
            int node = i;
            while (parent[node] != node) node = parent[node] = parent[parent[node]];
            answer[i] = value[node];
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), start = in.nextInt();
        int[] perf = new int[n];
        for (int i = 0; i < n; i++) perf[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int v : ratingsWithoutOne(start, perf)) out.append(v).append(' ');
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
