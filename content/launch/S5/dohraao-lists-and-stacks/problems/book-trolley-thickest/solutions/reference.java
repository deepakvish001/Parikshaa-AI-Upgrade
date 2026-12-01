import java.io.*;
import java.util.*;

public class Main {
    // One side of the trolley: books with, next to each, the biggest thickness from the bottom of
    // this stack up to it. The top is the book at this end of the row. Plain int arrays.
    static class Side {
        int[] val, mx;
        int size = 0;

        Side(int cap) { val = new int[cap]; mx = new int[cap]; }

        void push(int x) {
            val[size] = x;
            mx[size] = size == 0 ? x : Math.max(mx[size - 1], x);
            size++;
        }

        void pop() { size--; }

        int top() { return mx[size - 1]; }
    }

    // dst is empty: move the bottom half of src (at least one book) to dst, rebuild both maxima.
    static void refill(Side src, Side dst) {
        int half = (src.size + 1) / 2;
        int[] all = Arrays.copyOf(src.val, src.size);
        src.size = 0;
        for (int i = half; i < all.length; i++) src.push(all[i]);
        for (int i = half - 1; i >= 0; i--) dst.push(all[i]);
    }

    static int[] runTrolley(int[] code, int[] arg) {
        int q = code.length;
        Side left = new Side(q), right = new Side(q);  // left: leftmost on top; right: rightmost on top
        int[] answers = new int[q];
        int count = 0;
        for (int k = 0; k < q; k++) {
            if (code[k] == 1) left.push(arg[k]);
            else if (code[k] == 2) right.push(arg[k]);
            else if (code[k] == 3) {
                if (left.size == 0) {
                    refill(right, left);
                    int moved = left.size;  // viz: split
                }
                left.pop();
            } else if (code[k] == 4) {
                if (right.size == 0) {
                    refill(left, right);
                    int moved = right.size;  // viz: split
                }
                right.pop();
            } else {
                int best = -1;
                if (left.size > 0) best = left.top();
                if (right.size > 0 && right.top() > best) best = right.top();
                answers[count++] = best;  // viz: answer
            }
        }
        return Arrays.copyOf(answers, count);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[] code = new int[q], arg = new int[q];
        for (int k = 0; k < q; k++) {
            code[k] = in.nextInt();
            if (code[k] <= 2) arg[k] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int v : runTrolley(code, arg)) out.append(v).append('\n');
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
