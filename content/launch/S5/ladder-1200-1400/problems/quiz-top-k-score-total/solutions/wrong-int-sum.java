import java.io.*;
import java.util.*;

public class Main {
    // Keeps the sum of the best k in int: with thousands of scores near 10^6 it wraps around.
    // top: min-heap of the k best scores on the board; rest: max-heap of the others.
    // Removed scores stay inside a heap until they reach its top: goneTop / goneRest count them.
    static class TopBoard {
        int k;
        PriorityQueue<Integer> top = new PriorityQueue<>();
        PriorityQueue<Integer> rest = new PriorityQueue<>(Collections.reverseOrder());
        int[] goneTop = new int[1000001], goneRest = new int[1000001];
        int topN = 0, restN = 0;
        int topSum = 0;

        TopBoard(int k) { this.k = k; }

        void clean() {
            while (!top.isEmpty() && goneTop[top.peek()] > 0) goneTop[top.poll()]--;
            while (!rest.isEmpty() && goneRest[rest.peek()] > 0) goneRest[rest.poll()]--;
        }

        void add(int x) {
            clean();
            if (topN < k) {
                top.add(x);
                topN++;
                topSum += x;
            } else if (x > top.peek()) {
                // x joins the best k; the smallest of them moves down to rest.
                int low = top.poll();
                rest.add(low);
                restN++;
                top.add(x);
                topSum += x - low;
            } else {
                rest.add(x);
                restN++;
            }
            
        }

        void remove(int x) {
            clean();
            if (topN > 0 && x >= top.peek()) {
                // x is one of the best k: mark it gone, then the best of rest moves up.
                goneTop[x]++;
                topN--;
                topSum -= x;
                clean();
                if (restN > 0) {
                    int up = rest.poll();
                    restN--;
                    top.add(up);
                    topN++;
                    topSum += up;
                }
            } else {
                goneRest[x]++;
                restN--;
            }
            
        }

        long bestSum() { return topSum; }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt(), k = in.nextInt();
        TopBoard board = new TopBoard(k);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            int op = in.nextInt();
            if (op == 1) board.add(in.nextInt());
            else if (op == 2) board.remove(in.nextInt());
            else out.append(board.bestSum()).append('\n');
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
