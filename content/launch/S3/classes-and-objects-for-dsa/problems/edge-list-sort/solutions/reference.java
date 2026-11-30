import java.io.*;
import java.util.*;

public class Main {
    // One route of the plan. A record gives the constructor, the getters, equals and hashCode.
    // compareTo uses Integer.compare: w - o.w would overflow when the costs are far apart.
    record Edge(int u, int v, int w) implements Comparable<Edge> {
        public int compareTo(Edge o) {
            if (w != o.w) return Integer.compare(w, o.w);   // first by cost
            if (u != o.u) return Integer.compare(u, o.u);   // then by u
            return Integer.compare(v, o.v);                 // then by v
        }
    }

    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int m = readInt(in);
        Edge[] edges = new Edge[m];
        for (int i = 0; i < m; i++) {
            int u = readInt(in);
            int v = readInt(in);
            int w = readInt(in);
            edges[i] = new Edge(u, v, w);   // viz: read
        }
        Arrays.sort(edges);   // viz: sort
        StringBuilder out = new StringBuilder();
        for (Edge e : edges) {
            out.append(e.u()).append(' ').append(e.v()).append(' ').append(e.w()).append('\n');   // viz: emit
        }
        System.out.print(out);
    }

    // Reads one whole number, with an optional minus sign.
    static int readInt(DataInputStream in) throws IOException {
        int c = in.read();
        while (c == ' ' || c == '\n' || c == '\r' || c == '\t') c = in.read();
        boolean negative = false;
        if (c == '-') {
            negative = true;
            c = in.read();
        }
        int value = 0;
        while (c >= '0' && c <= '9') {
            value = value * 10 + (c - '0');
            c = in.read();
        }
        return negative ? -value : value;
    }
}
