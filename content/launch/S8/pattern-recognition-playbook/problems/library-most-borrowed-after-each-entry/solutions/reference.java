import java.io.*;
import java.util.*;

public class Main {
    // sign[i] is '+' or '-', x[i] is the book. Return the screen after each entry.
    static int[] topBooks(char[] sign, int[] x) {
        HashMap<Integer, Integer> out = new HashMap<>();
        PriorityQueue<int[]> heap = new PriorityQueue<>(
            (a, b) -> a[0] != b[0] ? Integer.compare(b[0], a[0]) : Integer.compare(a[1], b[1]));
        int[] screen = new int[x.length];
        for (int i = 0; i < x.length; i++) {
            int now = out.getOrDefault(x[i], 0) + (sign[i] == '+' ? 1 : -1);
            out.put(x[i], now);
            heap.add(new int[] {now, x[i]});  // viz: push
            while (!heap.isEmpty() && (heap.peek()[0] != out.get(heap.peek()[1]) || heap.peek()[0] == 0))
                heap.poll();  // viz: stale
            screen[i] = heap.isEmpty() ? 0 : heap.peek()[1];
        }
        return screen;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        char[] sign = new char[q];
        int[] x = new int[q];
        for (int i = 0; i < q; i++) {
            sign[i] = in.next().charAt(0);
            x[i] = in.nextInt();
        }
        int[] screen = topBooks(sign, x);
        StringBuilder text = new StringBuilder();
        for (int i = 0; i < q; i++) text.append(screen[i]).append(i + 1 < q ? " " : "\n");
        System.out.print(text);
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
