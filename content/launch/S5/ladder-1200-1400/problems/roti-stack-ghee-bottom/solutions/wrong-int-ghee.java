import java.io.*;
import java.util.*;

public class Main {
    // Keeps the ghee in int: after many big pours a roti passes 2147483647 and wraps.
    // val[i]: ghee the roti at height i got when it was put down (0 is the bottom).
    // add[i]: ghee still owed to every roti at heights 0..i (a lazy note, passed down on serve).
    static class RotiPlate {
        int[] val, add;
        int size = 0;

        RotiPlate(int cap) {
            val = new int[cap];
            add = new int[cap];
        }

        void push(long x, int c) {
            // c rotis with x grams each go on top.
            for (int j = 0; j < c; j++) {
                val[size] = (int) x;
                add[size] = 0;
                size++;
            }
        }

        void pour(long k, long v) {
            // The bottom min(k, size) rotis get v more: one note at the highest of them.
            int idx = (int) Math.min(k, size) - 1;
            if (idx >= 0) {
                add[idx] += (int) v;
            }
        }

        long serve() {
            if (size == 0) return -1;
            int t = size - 1;
            int ans = val[t] + add[t];
            if (t > 0) add[t - 1] += add[t];  // the note also covers every roti below
            add[t] = 0;
            size--;
            return ans;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        RotiPlate plate = new RotiPlate(100 * q + 1);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            int op = in.nextInt();
            if (op == 1) {
                long x = in.nextLong();
                int c = in.nextInt();
                plate.push(x, c);
            } else if (op == 2) {
                out.append(plate.serve()).append('\n');
            } else {
                long k = in.nextLong();
                long v = in.nextLong();
                plate.pour(k, v);
            }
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
