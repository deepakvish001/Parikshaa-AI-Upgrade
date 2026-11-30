import java.io.*;
import java.util.*;

public class Main {
    static class Packing {
        long dozen;
        long half;
        long single;
        long boxes;

        Packing(long dozen, long half, long single, long boxes) {
            this.dozen = dozen;
            this.half = half;
            this.single = single;
            this.boxes = boxes;
        }
    }

    // For every order: the boxes of 12, the boxes of 6, the single boxes, and all the boxes together.
    static Packing[] packOrders(long[] orders) {
        int t = orders.length;
        Packing[] result = new Packing[t];
        for (int i = 0; i < t; i++) {
            // TODO: your code here
            result[i] = new Packing(0, 0, 0, 0);
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        long[] orders = new long[t];
        for (int i = 0; i < t; i++) orders[i] = in.nextLong();
        Packing[] result = packOrders(orders);
        StringBuilder out = new StringBuilder();
        for (Packing p : result) {
            out.append(p.dozen).append(' ').append(p.half).append(' ').append(p.single).append(' ')
                .append(p.boxes).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
