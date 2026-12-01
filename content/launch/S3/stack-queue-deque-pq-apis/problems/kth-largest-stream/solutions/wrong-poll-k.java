import java.io.*;
import java.util.*;

public class Main {
    // Bug (speed): keeps EVERY score in a max-heap (Collections.reverseOrder()) and, for each
    // new score, polls k times to reach the k-th largest, then offers the k scores back.
    // With k = n / 2 that is about 10^5 * 10^5 / 2 heap operations.
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = nextInt(in), k = nextInt(in);
        PriorityQueue<Integer> heap = new PriorityQueue<>(Collections.reverseOrder());
        int[] taken = new int[k];
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            heap.offer(nextInt(in));
            if (heap.size() < k) {
                out.append("-1\n");
                continue;
            }
            for (int j = 0; j < k; j++) taken[j] = heap.poll();
            out.append(taken[k - 1]).append('\n');
            for (int j = 0; j < k; j++) heap.offer(taken[j]);
        }
        System.out.print(out);
    }

    private static int nextInt(DataInputStream in) throws IOException {
        int ret = 0, b = in.read();
        while (b < '0') b = in.read();
        while (b >= '0') {
            ret = ret * 10 + (b - '0');
            b = in.read();
        }
        return ret;
    }
}
