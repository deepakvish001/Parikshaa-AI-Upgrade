import java.io.*;
import java.util.*;

public class Main {
    static int[] bestGlows(int n, int[][] pipes, int[][] tours) {
        int total = 2 * n + 2;
        int[] head = new int[total];
        java.util.Arrays.fill(head, -1);
        int[] next = new int[4 * pipes.length];
        int[] to = new int[4 * pipes.length];
        int[] dye = new int[4 * pipes.length];
        int count = 0;
        for (int[] e : pipes) {
            int[] from = {2 * e[0], 2 * e[1] + 1, 2 * e[0] + 1, 2 * e[1]};
            int[] into = {2 * e[1] + 1, 2 * e[0], 2 * e[1], 2 * e[0] + 1};
            for (int k = 0; k < 4; k++) {
                to[count] = into[k];
                dye[count] = e[2];
                next[count] = head[from[k]];
                head[from[k]] = count++;
            }
        }
        int[] part = new int[total];
        java.util.Arrays.fill(part, -1);
        int[] value = new int[total];
        int[] stack = new int[total];
        int[][] bases = new int[total][];
        int parts = 0;
        for (int start = 2; start < total; start++) {
            if (part[start] >= 0) continue;
            int[] basis = new int[30];
            part[start] = parts;
            int size = 0;
            stack[size++] = start;
            while (size > 0) {
                int x = stack[--size];
                for (int i = head[x]; i >= 0; i = next[i]) {
                    int y = to[i];
                    if (part[y] < 0) {
                        part[y] = parts;
                        value[y] = value[x] ^ dye[i];
                        stack[size++] = y;
                    } else {
                        int loop = value[x] ^ value[y] ^ dye[i];
                        for (int bit = 29; bit >= 0 && loop != 0; bit--) {
                            if (((loop >> bit) & 1) == 0) continue;
                            if (basis[bit] == 0) {
                                basis[bit] = loop;
                                break;
                            }
                            loop ^= basis[bit];
                        }
                    }
                }
            }
            bases[parts++] = basis;
        }
        int[] result = new int[tours.length];
        for (int i = 0; i < tours.length; i++) {
            int s = 2 * tours[i][0], e = 2 * tours[i][1] + tours[i][2], best = -1;
            if (part[s] == part[e]) {
                best = value[s] ^ value[e];
                for (int bit = 29; bit >= 0; bit--) best = Math.max(best, best ^ bases[part[s]][bit]);
            }
            result[i] = best;  // viz: tour
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] pipes = new int[m][3];
        int[][] tours = new int[q][3];
        for (int i = 0; i < m; i++) for (int k = 0; k < 3; k++) pipes[i][k] = in.nextInt();
        for (int i = 0; i < q; i++) for (int k = 0; k < 3; k++) tours[i][k] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int v : bestGlows(n, pipes, tours)) out.append(v).append('\n');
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
