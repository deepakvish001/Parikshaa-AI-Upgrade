import java.io.*;
import java.util.*;

public class Main {
    // Order ids live in the heap; amount[] and state[] are looked up by id.
    static long[] amount;
    static byte[] state;  // 0 active, 1 served, 2 cancelled
    static int placed = 0, active = 0;
    // Largest amount first, then the smaller id. Long.compare, never a subtraction.
    static PriorityQueue<Integer> heap = new PriorityQueue<>((x, y) -> {
        if (amount[x] != amount[y]) return Long.compare(amount[y], amount[x]);
        return Integer.compare(x, y);
    });

    static void addOrder(long x) {
        int oid = ++placed;
        amount[oid] = x;
        heap.add(oid);  // viz: add
        active++;
    }

    static void cancelOrder(int oid) {
        if (state[oid] == 0) {
            // Lazy deletion: only mark it. Its heap entry stays and is thrown away later.
            state[oid] = 2;
            active--;  // viz: cancel
        }
    }

    // Returns the id of the served order, or -1 if no order is active.
    static int serveNext() {
        // Throw away dead entries at the top until the top is a live order.
        while (!heap.isEmpty() && state[heap.peek()] != 0) {
            heap.poll();  // viz: skip
        }
        if (heap.isEmpty()) return -1;
        int oid = heap.poll();
        state[oid] = 1;
        active--;  // viz: serve
        return oid;
    }

    static int activeCount() { return active; }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        amount = new long[q + 1];
        state = new byte[q + 1];
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < q; t++) {
            String op = in.next();
            if (op.equals("a")) {
                addOrder(in.nextLong());
            } else if (op.equals("c")) {
                cancelOrder(in.nextInt());
            } else if (op.equals("s")) {
                int oid = serveNext();
                out.append(oid < 0 ? "EMPTY" : String.valueOf(oid)).append('\n');
            } else {
                out.append(activeCount()).append('\n');
            }
        }
        System.out.print(out);
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
