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

    // Big boxes first: as many boxes of 12 as fit, then one box of 6 if 6 are left,
    // then the last 0 to 5 sweets go into single boxes. n can be 10^18: long.
    static Packing[] packOrders(long[] orders) {
        int t = orders.length;
        Packing[] result = new Packing[t];
        for (int i = 0; i < t; i++) {
            long n = orders[i];
            long dozen = n / 12;  // viz: dozen
            long rest = n % 12;
            long half = rest / 6;
            long single = rest % 6;  // viz: rest
            result[i] = new Packing(dozen, half, single, dozen + half + single);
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
