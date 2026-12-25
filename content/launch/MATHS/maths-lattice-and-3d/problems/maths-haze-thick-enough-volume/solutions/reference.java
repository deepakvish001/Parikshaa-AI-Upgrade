import java.io.*;
import java.util.*;

public class Main {
    // boxes[i] = {x1, y1, z1, x2, y2, z2}. Return the volume inside at least k boxes.
    static long thickVolume(int[][] boxes, int k) {
        int n = boxes.length;
        int[] xs = new int[2 * n];
        int[] zs = new int[2 * n];
        int[][] ends = new int[2 * n][];
        for (int i = 0; i < n; i++) {
            int[] b = boxes[i];
            xs[2 * i] = b[0];
            xs[2 * i + 1] = b[3];
            zs[2 * i] = b[2];
            zs[2 * i + 1] = b[5];
            ends[2 * i] = new int[] {b[1], 1, i};
            ends[2 * i + 1] = new int[] {b[4], -1, i};
        }
        xs = Arrays.stream(xs).sorted().distinct().toArray();
        zs = Arrays.stream(zs).sorted().distinct().toArray();
        Arrays.sort(ends, (a, b) -> Integer.compare(a[0], b[0]));
        long total = 0;
        int[][] slab = new int[2 * n][4];
        for (int m = 0; m + 1 < zs.length; m++) {
            int size = 0;
            for (int[] e : ends) {
                int[] b = boxes[e[2]];
                if (b[2] <= zs[m] && zs[m + 1] <= b[5]) {
                    slab[size][0] = e[0];
                    slab[size][1] = e[1];
                    slab[size][2] = b[0];
                    slab[size][3] = b[3];
                    size++;
                }
            }
            long area = 0;
            for (int j = 0; j + 1 < xs.length; j++) {
                int open = 0, last = 0;
                long length = 0;
                for (int i = 0; i < size; i++) {
                    int[] e = slab[i];
                    if (e[2] <= xs[j] && xs[j + 1] <= e[3]) {
                        if (open >= k) length += e[0] - last;
                        open += e[1];
                        last = e[0];
                    }
                }
                area += length * (xs[j + 1] - xs[j]);
            }
            total += area * (zs[m + 1] - zs[m]);  // viz: slab
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[][] boxes = new int[n][6];
        for (int[] b : boxes) for (int i = 0; i < 6; i++) b[i] = in.nextInt();
        System.out.println(thickVolume(boxes, k));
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
