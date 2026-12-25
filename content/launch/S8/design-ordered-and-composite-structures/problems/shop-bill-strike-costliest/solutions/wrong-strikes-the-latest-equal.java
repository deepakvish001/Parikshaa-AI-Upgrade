import java.io.*;
import java.util.*;

public class Main {
    static class BillPad {
        private final int[] price = new int[60005], stack = new int[60005];
        private final boolean[] gone = new boolean[60005];
        private final PriorityQueue<int[]> heap = new PriorityQueue<>(
            (a, b) -> a[0] != b[0] ? Integer.compare(b[0], a[0]) : Integer.compare(b[1], a[1]));
        private int lines = 0, top = 0, live = 0;

        int add(int p) {
            price[lines] = p;
            stack[top++] = lines;
            heap.add(new int[] {p, lines});
            lines++;
            live++;
            return live;  // viz: add
        }

        int undo() {
            if (live == 0) return 0;
            while (gone[stack[top - 1]]) top--;
            int line = stack[--top];
            gone[line] = true;
            live--;
            return price[line];  // viz: undo
        }

        int strikeCostliest() {
            if (live == 0) return 0;
            while (gone[heap.peek()[1]]) heap.poll();
            int line = heap.poll()[1];
            gone[line] = true;
            live--;
            return price[line];  // viz: strike
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        BillPad pad = new BillPad();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            out.append(op.equals("A") ? pad.add(in.nextInt()) : op.equals("U") ? pad.undo() : pad.strikeCostliest()).append('\n');
        }
        System.out.print(out);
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
