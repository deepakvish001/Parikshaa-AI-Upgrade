import java.io.*;
import java.util.*;

public class Main {
    static long[] x, h;

    static int add(int[] st, int size, int i) {
        while (size > 1) {
            int p = st[size - 2], q = st[size - 1];
            if ((x[q] - x[p]) * (h[i] - h[p]) - (h[q] - h[p]) * (x[i] - x[p]) < 0) break;
            size--;
        }
        st[size] = i;
        return size + 1;
    }

    static long edge(int p, int q) {
        return (x[q] - x[p]) * (h[p] + h[q]);
    }

    static long wall(int[] st, int size) {
        long s = 0;
        for (int i = 1; i < size; i++) s += edge(st[i - 1], st[i]);
        return s;
    }

    // x[i], h[i] describe pole i+1. Return {pole number, twice the area}.
    static long[] removePole() {
        // TODO: your code here
        return new long[] {0, 0};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
