import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int q = nextInt(in);
        // PriorityQueue is a min-heap for the comparator we give. Integer.compare never overflows;
        // a.t - b.t would, because 2 * 10^9 - (-2 * 10^9) does not fit in an int.
        // cancel only clears waiting[id]; send pops stale entries off the top first.
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) ->
                a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        boolean[] waiting = new boolean[1000001];
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int op = nextOp(in);
            if (op == 'a') {
                int id = nextInt(in), t = nextInt(in);
                heap.add(new int[] {t, id});
                waiting[id] = true;                                            // viz: add
            } else if (op == 'c') {
                int id = nextInt(in);
                waiting[id] = false;                                           // viz: cancel
            } else {
                while (!heap.isEmpty() && !waiting[heap.peek()[1]]) {
                    heap.poll();                                               // viz: skip
                }
                if (!heap.isEmpty()) {
                    int id = heap.poll()[1];
                    waiting[id] = false;
                    out.append(id).append('\n');                               // viz: send
                } else {
                    out.append("IDLE\n");                                      // viz: idle
                }
            }
        }
        System.out.print(out);
    }

    // reads a word and returns its first letter: 'a'dd, 'c'ancel or 's'end
    static int nextOp(DataInputStream in) throws IOException {
        int c = in.read();
        while (c <= ' ') c = in.read();
        int first = c;
        while (c > ' ') c = in.read();
        return first;
    }

    static int nextInt(DataInputStream in) throws IOException {
        int c = in.read();
        while (c <= ' ') c = in.read();
        boolean neg = c == '-';
        if (neg) c = in.read();
        int r = 0;
        while (c > ' ') {
            r = r * 10 + (c - '0');
            c = in.read();
        }
        return neg ? -r : r;
    }
}
