import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = nextInt(in);
        int[] s = new int[n], e = new int[n];
        for (int i = 0; i < n; i++) {
            s[i] = nextInt(in);
            e[i] = nextInt(in);
        }
        // Sort meeting numbers by start; Arrays.sort on objects is stable, so equal starts keep
        // input order. Java's PriorityQueue is a MIN-heap by default, which is what both heaps
        // need: busy gives the earliest end first, freeRooms the lowest room number first.
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (a, b) -> Integer.compare(s[a], s[b]));
        PriorityQueue<int[]> busy = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        PriorityQueue<Integer> freeRooms = new PriorityQueue<>();
        int[] room = new int[n];
        int opened = 0;
        for (int i : order) {
            while (!busy.isEmpty() && busy.peek()[0] <= s[i]) {
                freeRooms.offer(busy.poll()[1]);                               // viz: free
            }
            int r;
            if (!freeRooms.isEmpty()) {
                r = freeRooms.poll();                                          // viz: reuse
            } else {
                r = ++opened;                                                  // viz: open
            }
            room[i] = r;
            busy.offer(new int[] {e[i], r});
        }
        StringBuilder out = new StringBuilder();
        out.append(opened).append('\n');
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(room[i]);
        }
        out.append('\n');                                                      // viz: answer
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
