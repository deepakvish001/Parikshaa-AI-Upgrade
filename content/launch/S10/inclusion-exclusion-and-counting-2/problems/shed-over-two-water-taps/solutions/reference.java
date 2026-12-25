import java.io.*;
import java.util.*;

public class Main {
    static long countSpots(int W, int H, int a, int b, int[][] taps) {
        int k = taps.length;
        int[][] boxes = new int[1 << k][];
        boxes[0] = new int[] {1, W - a + 1, 1, H - b + 1};
        long total = 0;
        for (int mask = 1; mask < (1 << k); mask++) {
            int[] tap = taps[Integer.numberOfTrailingZeros(mask)];
            int[] box = boxes[mask & (mask - 1)].clone();
            box[0] = Math.max(box[0], tap[0] - a + 1);
            box[1] = Math.min(box[1], tap[0]);
            box[2] = Math.max(box[2], tap[1] - b + 1);
            box[3] = Math.min(box[3], tap[1]);
            boxes[mask] = box;
            long area = (long) Math.max(0, box[1] - box[0] + 1) * Math.max(0, box[3] - box[2] + 1);
            int size = Integer.bitCount(mask);
            long weight = size % 2 == 0 ? size - 1 : 1 - size;
            total += weight * area;  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int W = in.nextInt(), H = in.nextInt(), a = in.nextInt(), b = in.nextInt(), k = in.nextInt();
        int[][] taps = new int[k][2];
        for (int[] t : taps) {
            t[0] = in.nextInt();
            t[1] = in.nextInt();
        }
        System.out.println(countSpots(W, H, a, b, taps));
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
