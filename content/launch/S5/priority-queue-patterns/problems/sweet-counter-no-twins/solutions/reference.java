import java.io.*;
import java.util.*;

public class Main {
    // Returns the row of kinds (from 1), or null if no good row exists.
    static int[] arrangeRow(int[] c) {
        int n = c.length;
        int[] left = c.clone();
        // A heap of kinds: more plates left first, then the smaller kind number.
        PriorityQueue<Integer> heap = new PriorityQueue<>((x, y) -> {
            if (left[x] != left[y]) return Integer.compare(left[y], left[x]);
            return Integer.compare(x, y);
        });
        int total = 0;
        for (int k = 0; k < n; k++) {
            heap.add(k);
            total += c[k];
        }
        int[] row = new int[total];
        int len = 0, prev = -1;
        while (!heap.isEmpty()) {
            int k = heap.poll();
            if (k == prev) {
                // The best kind is the one we just placed: it may not go next to itself.
                if (heap.isEmpty()) return null;  // only that kind is left: no good row exists
                int second = heap.poll();
                heap.add(k);  // viz: skip
                k = second;
            }
            row[len++] = k + 1;  // viz: place
            // A kind is changed only while it is outside the heap, so the heap order stays valid.
            left[k]--;
            if (left[k] > 0) heap.add(k);
            prev = k;
        }
        return row;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        int[] row = arrangeRow(c);
        if (row == null) {
            System.out.println(-1);
            return;
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < row.length; i++) {
            if (i > 0) out.append(' ');
            out.append(row[i]);
        }
        System.out.println(out);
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
