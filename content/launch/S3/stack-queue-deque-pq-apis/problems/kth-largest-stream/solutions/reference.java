import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = nextInt(in), k = nextInt(in);
        // Java PriorityQueue is a MIN-heap by default (natural order), exactly what we need:
        // peek() is the smallest of the k largest scores so far, the k-th largest.
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            int x = nextInt(in);
            if (heap.size() < k) {
                heap.offer(x);                                                 // viz: grow
            } else if (x > heap.peek()) {
                heap.poll();
                heap.offer(x);                                                 // viz: swap
            }
            if (heap.size() < k) {
                out.append("-1\n");                                            // viz: wait
            } else {
                out.append(heap.peek()).append('\n');                          // viz: answer
            }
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
