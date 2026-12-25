import java.io.*;
import java.util.*;

public class Main {
    // clusters[i] is {s, h}. Return the number of windows, or -1.
    static long restartWindows(long k, int[][] clusters) {
        long total = 0, need = 0;
        for (int[] cluster : clusters) {
            long size = cluster[0], room = size - cluster[1];
            if (room == 0) return -1;
            total += size;
            need = Math.max(need, (size + room - 1) / room);  // viz: one
        }
        return Math.max(need, (total + k - 1) / k);  // viz: all
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int c = in.nextInt();
        long k = in.nextLong();
        int[][] clusters = new int[c][2];
        for (int[] p : clusters) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        System.out.println(restartWindows(k, clusters));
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
