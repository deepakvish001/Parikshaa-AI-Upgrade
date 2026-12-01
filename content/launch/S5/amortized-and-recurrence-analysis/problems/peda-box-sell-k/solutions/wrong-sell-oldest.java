import java.io.*;
import java.util.*;

public class Main {
    // Bug: treats the pile like a line and sells the oldest boxes (from the bottom) first,
    // so the box left on top is wrong.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        ArrayDeque<Integer> pile = new ArrayDeque<>();
        long cost = 0;
        for (int i = 0; i < q; i++) {
            String op = in.next();
            long v = in.nextLong();
            if (op.equals("add")) {
                pile.addLast((int) v);
                cost++;
            } else {
                long m = Math.min(v, (long) pile.size());
                for (long j = 0; j < m; j++) pile.pollFirst();
                cost += m;
            }
        }
        System.out.println(cost);
        System.out.println(pile.isEmpty() ? "EMPTY" : String.valueOf(pile.peekLast()));
    }
}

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
