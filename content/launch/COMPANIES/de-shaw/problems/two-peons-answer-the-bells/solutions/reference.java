import java.io.*;
import java.util.*;

public class Main {
    static long fewestSteps(int L, long p, long q, long[] rooms) {
        int n = rooms.length;
        long[] idle = new long[n + 2], value = new long[n + 2];
        int[] start = new int[n + 2];
        idle[0] = q;
        idle[1] = p;
        value[0] = Math.abs(p - rooms[0]);
        value[1] = Math.abs(q - rooms[0]);
        int head = 0, size = 2;
        long shift = 0;
        for (int i = 1; i < n; i++) {
            long room = rooms[i];
            long sw = Long.MAX_VALUE;
            for (int k = head; k < size; k++) sw = Math.min(sw, value[k] + Math.abs(idle[k] - room));
            sw += shift;  // viz: bell
            shift += Math.abs(room - rooms[i - 1]);
            idle[size] = rooms[i - 1];
            value[size] = sw - shift;
            start[size] = i;
            size++;
            while (i - start[head] + 1 > L) head++;
        }
        long best = Long.MAX_VALUE;
        for (int k = head; k < size; k++) best = Math.min(best, value[k]);
        return best + shift;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), L = in.nextInt();
        long p = in.nextLong(), q = in.nextLong();
        long[] rooms = new long[n];
        for (int i = 0; i < n; i++) rooms[i] = in.nextLong();
        System.out.println(fewestSteps(L, p, q, rooms));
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
