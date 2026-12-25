import java.io.*;
import java.util.*;

public class Main {
    static boolean possible(int halls, int n, int k, long[] order, int[] end, int[] fixed) {
        PriorityQueue<Long> running = new PriorityQueue<>();
        PriorityQueue<Long> droppable = new PriorityQueue<>();
        boolean[] dropped = new boolean[n];
        int alive = 0, used = 0;
        for (long key : order) {
            int s = (int) (key >> 20);
            int i = (int) (key & 0xFFFFF);
            while (!running.isEmpty() && (running.peek() >> 20) <= s) {
                if (!dropped[(int) (running.poll() & 0xFFFFF)]) alive--;
            }
            running.add(((long) end[i] << 20) | i);
            if (fixed[i] == 0) droppable.add(-(((long) end[i] << 20) | i));
            alive++;  // viz: take
            if (alive > halls) {
                if (droppable.isEmpty() || ((-droppable.peek()) >> 20) <= s || used == k) return false;
                dropped[(int) ((-droppable.poll()) & 0xFFFFF)] = true;
                used++;
                alive--;
            }
        }
        return true;
    }

    static int fewestHalls(int n, int k, int[] start, int[] end, int[] fixed) {
        long[] order = new long[n];
        for (int i = 0; i < n; i++) order[i] = ((long) start[i] << 20) | i;
        Arrays.sort(order);
        int low = 0, high = n;
        while (low < high) {
            int mid = (low + high) / 2;
            if (possible(mid, n, k, order, end, fixed)) high = mid;
            else low = mid + 1;
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] start = new int[n], end = new int[n], fixed = new int[n];
        for (int i = 0; i < n; i++) {
            start[i] = in.nextInt();
            end[i] = in.nextInt();
            fixed[i] = in.nextInt();
        }
        System.out.println(fewestHalls(n, k, start, end, fixed));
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
