import java.io.*;
import java.util.*;

public class Main {
    // Adds weight * max(0, at - x) and returns how much the minimum rises.
    // A piece is place * 16 + weight; weight 15 never runs out.
    static long tilt(PriorityQueue<Long> near, long noff, PriorityQueue<Long> far, long foff, long at, int weight) {
        long rise = 0;
        int moved = 0;
        while (weight > 0) {
            long top = near.peek(), place = (top >> 4) + noff;
            int amount = (int) (top & 15);
            if (place >= at) break;
            int part = Math.min(weight, amount);
            rise += part * (at - place);
            far.add((-place - foff) * 16 + part);
            if (amount != 15) {
                near.poll();
                if (part < amount) near.add(top - part);
            }
            weight -= part;
            moved += part;
        }
        if (weight > 0) far.add((-at - foff) * 16 + weight);
        if (moved > 0) near.add((at - noff) * 16 + moved);
        return rise;
    }

    static long valueAt(PriorityQueue<Long> heap, long off, long at) {
        long sum = 0;
        for (long piece : heap) sum += Math.max(0, at - (piece >> 4) - off) * (piece & 15);
        return sum;
    }

    // Return the smallest total cost, or -1.
    static long cheapestMoves(int n, int[] stock, int[] low, int[] high, int[] right, int[] left) {
        long everything = 0, least = 0, most = 0;
        for (int i = 0; i < n; i++) {
            everything += stock[i];
            least += low[i];
            most += high[i];
        }
        if (everything < least || everything > most) return -1;
        PriorityQueue<Long> lheap = new PriorityQueue<>(), rheap = new PriorityQueue<>();
        lheap.add(15L);  // places in lheap are negated
        rheap.add(15L);
        long loff = 0, roff = 0, floor = 0, now = 0;
        for (int i = 0; i + 1 < n; i++) {
            loff -= low[i];
            roff += high[i];
            now += stock[i];
            floor += tilt(rheap, roff, lheap, loff, now, right[i]);
            floor += tilt(lheap, loff, rheap, roff, -now, left[i]);  // viz: road
        }
        loff -= low[n - 1];
        roff += high[n - 1];
        return floor + valueAt(rheap, roff, everything) + valueAt(lheap, loff, -everything);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] v = {new int[n], new int[n], new int[n], new int[n - 1], new int[n - 1]};
        for (int[] row : v)
            for (int i = 0; i < row.length; i++) row[i] = in.nextInt();
        System.out.println(cheapestMoves(n, v[0], v[1], v[2], v[3], v[4]));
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
