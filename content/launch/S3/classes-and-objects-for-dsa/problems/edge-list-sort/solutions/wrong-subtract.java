import java.io.*;
import java.util.*;

public class Main {
    // Bug: compareTo returns w - o.w. For w = 2 * 10^9 and o.w = -2 * 10^9 the true difference is
    // 4 * 10^9, which does not fit in int: it wraps to -294967296, so the bigger cost is called smaller.
    static class Edge implements Comparable<Edge> {
        int u, v, w;

        Edge(int u, int v, int w) {
            this.u = u;
            this.v = v;
            this.w = w;
        }

        public int compareTo(Edge o) {
            if (w != o.w) return w - o.w;
            if (u != o.u) return u - o.u;
            return v - o.v;
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int m = Integer.parseInt(br.readLine().trim());
        Edge[] edges = new Edge[m];
        for (int i = 0; i < m; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            edges[i] = new Edge(Integer.parseInt(st.nextToken()), Integer.parseInt(st.nextToken()), Integer.parseInt(st.nextToken()));
        }
        Arrays.sort(edges);
        StringBuilder out = new StringBuilder();
        for (Edge e : edges) out.append(e.u).append(' ').append(e.v).append(' ').append(e.w).append('\n');
        System.out.print(out);
    }
}
