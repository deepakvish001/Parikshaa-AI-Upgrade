import java.io.*;
import java.util.*;

public class Main {
    // Mistake: one variable for the thickest book, raised when a thicker book is put on, but never
    // lowered when the thickest book is taken off. After that removal the answer is stale.
    static int[] runTrolley(int[] code, int[] arg) {
        int q = code.length;
        ArrayDeque<Integer> row = new ArrayDeque<>();
        int best = -1;
        int[] answers = new int[q];
        int count = 0;
        for (int k = 0; k < q; k++) {
            if (code[k] == 1) { row.addFirst(arg[k]); best = Math.max(best, arg[k]); }
            else if (code[k] == 2) { row.addLast(arg[k]); best = Math.max(best, arg[k]); }
            else if (code[k] == 3) { row.pollFirst(); if (row.isEmpty()) best = -1; }
            else if (code[k] == 4) { row.pollLast(); if (row.isEmpty()) best = -1; }
            else answers[count++] = best;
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
