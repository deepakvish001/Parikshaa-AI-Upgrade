import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int m = nextInt(in);
        int[][] lists = new int[m][];
        for (int i = 0; i < m; i++) {
            int L = nextInt(in);
            lists[i] = new int[L];
            for (int j = 0; j < L; j++) lists[i][j] = nextInt(in);
        }
        // Bug: the comparator subtracts. For 2 * 10^9 and -2 * 10^9, a[0] - b[0] is 4 * 10^9,
        // which wraps to a negative int, so the heap thinks the big value is the smaller one.
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);
        for (int i = 0; i < m; i++)
            if (lists[i].length > 0) pq.add(new int[] {lists[i][0], i, 0});
        StringBuilder out = new StringBuilder();
        while (!pq.isEmpty()) {
            int[] h = pq.poll();
            int v = h[0], i = h[1], j = h[2];
            out.append(v).append(' ');
            if (j + 1 < lists[i].length) pq.add(new int[] {lists[i][j + 1], i, j + 1});
        }
        out.setCharAt(out.length() - 1, '\n');
        System.out.print(out);
    }

    static int nextInt(DataInputStream in) throws IOException {
        int b = in.read();
        while (b != '-' && (b < '0' || b > '9')) b = in.read();
        boolean neg = b == '-';
        if (neg) b = in.read();
        long value = 0;
        while (b >= '0' && b <= '9') {
            value = value * 10 + (b - '0');
            b = in.read();
        }
        return (int) (neg ? -value : value);
    }
}
