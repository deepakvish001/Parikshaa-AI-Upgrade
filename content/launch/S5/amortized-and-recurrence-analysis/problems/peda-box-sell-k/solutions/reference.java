import java.io.*;
import java.util.*;

public class Main {
    // The pile of peda boxes is a stack on an array of size q: pile[0..top-1], the top is the box added last.
    static int[] pile;
    static int top = 0;
    static long cost = 0;

    // Put box w on top. Handling one box costs 1.
    static void addBox(int w) {
        pile[top++] = w;
        cost += 1;  // viz: add
    }

    // Sell up to k boxes from the top. Only boxes that are really there are handled,
    // so the work is min(k, size), never k.
    static long sellBoxes(long k) {
        long m = Math.min(k, (long) top);
        for (long i = 0; i < m; i++) top--;
        cost += m;  // viz: sell
        return m;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        pile = new int[q];
        for (int i = 0; i < q; i++) {
            String op = in.next();
            long v = in.nextLong();
            if (op.equals("add")) addBox((int) v);
            else sellBoxes(v);
        }
        StringBuilder out = new StringBuilder();
        out.append(cost).append('\n');
        out.append(top == 0 ? "EMPTY" : String.valueOf(pile[top - 1])).append('\n');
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
