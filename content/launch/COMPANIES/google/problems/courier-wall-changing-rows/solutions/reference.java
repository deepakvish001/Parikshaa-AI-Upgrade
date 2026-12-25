import java.io.*;
import java.util.*;

public class Main {
    // wall[i] is row i + 1. An event is {1, i} with its string in rows[k], or {2, l, r, c}. Return {row, column} for every type 2.
    static List<int[]> trackParcels(int h, int w, String[] wall, int[][] events, String[] rows) {
        int size = 1;
        while (size < h) size *= 2;
        int[][] out = new int[2 * size][w];
        int[][] jam = new int[2 * size][w];
        for (int[] a : out)
            for (int c = 0; c < w; c++) a[c] = c;
        for (int i = 0; i < h; i++) setRow(out[size + i], jam[size + i], i, wall[i]);
        for (int node = size - 1; node > 0; node--) pull(out, jam, node);
        List<int[]> reports = new ArrayList<>();
        for (int k = 0; k < events.length; k++) {
            int[] e = events[k];
            if (e[0] == 1) {
                int i = e[1] - 1;
                setRow(out[size + i], jam[size + i], i, rows[k]);  // viz: change
                for (int node = (size + i) / 2; node > 0; node /= 2) pull(out, jam, node);
                continue;
            }
            int[] first = new int[40], last = new int[40];
            int a = 0, b = 0;
            for (int lo = size + e[1] - 1, hi = size + e[2]; lo < hi; lo /= 2, hi /= 2) {
                if ((lo & 1) == 1) first[a++] = lo++;
                if ((hi & 1) == 1) last[b++] = --hi;
            }
            while (b > 0) first[a++] = last[--b];
            int c = e[3] - 1, stuck = 0;
            for (int t = 0; t < a && stuck == 0; t++) {
                stuck = jam[first[t]][c];
                c = out[first[t]][c];  // viz: hop
            }
            reports.add(new int[] {stuck, c + 1});
        }
        return reports;
    }

    static void setRow(int[] out, int[] jam, int i, String s) {
        int w = out.length;
        for (int c = 0; c < w; c++) {
            char box = s.charAt(c);
            int to = c;
            if (box == 'L' && c > 0) to = c - 1;
            else if (box == 'R' && c < w - 1) to = c + 1;
            out[c] = to;
            jam[c] = box == 'X' ? i + 1 : 0;
        }
    }

    static void pull(int[][] out, int[][] jam, int node) {
        int a = 2 * node, b = a + 1;
        for (int c = 0; c < out[node].length; c++) {
            int mid = out[a][c];
            if (jam[a][c] != 0) {
                out[node][c] = mid;
                jam[node][c] = jam[a][c];
            } else {
                out[node][c] = out[b][mid];
                jam[node][c] = jam[b][mid];
            }
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int h = in.nextInt(), w = in.nextInt(), q = in.nextInt();
        String[] wall = new String[h];
        for (int i = 0; i < h; i++) wall[i] = in.next();
        int[][] events = new int[q][];
        String[] rows = new String[q];
        for (int k = 0; k < q; k++) {
            int type = in.nextInt();
            if (type == 1) {
                events[k] = new int[] {1, in.nextInt()};
                rows[k] = in.next();
            } else {
                events[k] = new int[] {2, in.nextInt(), in.nextInt(), in.nextInt()};
            }
        }
        StringBuilder text = new StringBuilder();
        for (int[] p : trackParcels(h, w, wall, events, rows)) text.append(p[0]).append(' ').append(p[1]).append('\n');
        System.out.print(text);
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
