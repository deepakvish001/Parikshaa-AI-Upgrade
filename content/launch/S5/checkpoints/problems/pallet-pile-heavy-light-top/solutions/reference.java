import java.io.*;
import java.util.*;

public class Main {
    // ops[k] is {type, w}: type 0 put w, 1 top, 2 heavy, 3 light. Fill out and return how many reports.
    static int palletPile(int[][] ops, int[] out) {
        int q = ops.length, count = 0, size = 0, height = 0;
        int[] weight = new int[q], stack = new int[q];
        boolean[] gone = new boolean[q];
        PriorityQueue<int[]> big = new PriorityQueue<>((a, b) -> a[0] != b[0] ? Integer.compare(b[0], a[0]) : Integer.compare(b[1], a[1]));
        PriorityQueue<int[]> small = new PriorityQueue<>((a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        for (int[] op : ops) {
            if (op[0] == 0) {
                weight[size] = op[1];
                stack[height++] = size;
                big.add(new int[] {op[1], size});
                small.add(new int[] {op[1], size});
                size++;
                continue;
            }
            while (height > 0 && gone[stack[height - 1]]) height--;
            if (height == 0) {
                out[count++] = -1;
                continue;
            }
            int i;
            if (op[0] == 1) {
                i = stack[--height];
            } else {
                PriorityQueue<int[]> heap = op[0] == 2 ? big : small;
                while (gone[heap.peek()[1]]) heap.poll();
                i = heap.poll()[1];
            }
            gone[i] = true;
            out[count++] = weight[i];  // viz: take
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[][] ops = new int[q][2];
        for (int k = 0; k < q; k++) {
            String word = in.next();
            if (word.equals("put")) ops[k][1] = in.nextInt();
            else ops[k][0] = word.equals("top") ? 1 : word.equals("heavy") ? 2 : 3;
        }
        int[] out = new int[q];
        int count = palletPile(ops, out);
        StringBuilder text = new StringBuilder();
        for (int k = 0; k < count; k++) text.append(k > 0 ? " " : "").append(out[k]);
        System.out.println(text);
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
