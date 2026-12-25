import java.io.*;
import java.util.*;

public class Main {
    // a and p belong to flights 1..n; each op is {kind, x, y, z}. Return the answers of kind 2.
    static List<Long> runwayFree(int[] a, int[] p, int[][] ops) {
        int n = a.length, size = 1;
        while (size < n) size *= 2;
        long[] total = new long[2 * size], done = new long[2 * size];
        for (int i = 0; i < n; i++) {
            total[size + i] = p[i];
            done[size + i] = (long) a[i] + p[i];
        }
        for (int node = size - 1; node > 0; node--) {
            total[node] = total[2 * node] + total[2 * node + 1];
            done[node] = Math.max(done[2 * node] + total[2 * node + 1], done[2 * node + 1]);
        }
        List<Long> answers = new ArrayList<>();
        int[] front = new int[64], back = new int[64];
        for (int[] op : ops) {
            if (op[0] == 1) {
                int node = size + op[1] - 1;
                total[node] = op[3];
                done[node] = (long) op[2] + op[3];
                for (node /= 2; node > 0; node /= 2) {
                    total[node] = total[2 * node] + total[2 * node + 1];
                    done[node] = Math.max(done[2 * node] + total[2 * node + 1], done[2 * node + 1]);
                }
            } else {
                int f = 0, b = 0;
                for (int low = op[1] - 1 + size, high = op[2] + size; low < high; low /= 2, high /= 2) {
                    if ((low & 1) == 1) front[f++] = low++;
                    if ((high & 1) == 1) back[b++] = --high;
                }
                while (b > 0) front[f++] = back[--b];
                long freeAt = op[3];
                for (int k = 0; k < f; k++) freeAt = Math.max(freeAt + total[front[k]], done[front[k]]);  // viz: piece
                answers.add(freeAt);
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n], p = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            p[i] = in.nextInt();
        }
        int[][] ops = new int[q][4];
        for (int[] op : ops)
            for (int k = 0; k < 4; k++) op[k] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long x : runwayFree(a, p, ops)) out.append(x).append('\n');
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
