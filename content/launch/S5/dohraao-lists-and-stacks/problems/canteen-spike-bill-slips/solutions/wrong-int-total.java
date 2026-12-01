import java.io.*;
import java.util.*;

public class Main {
    // Same plan as the reference, but the running totals are int.
    static int[] pre;
    static int size = 0;

    static void pushSlip(int x) {
        pre[size + 1] = pre[size] + x;  // passes 2147483647 and wraps
        size++;
    }

    static void pullSlip() {
        if (size == 0) return;
        size--;
    }

    static int topTotal(int k) {
        int take = Math.min(k, size);
        return pre[size] - pre[size - take];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        pre = new int[q + 2];
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String c = in.next();
            if (c.equals("+")) pushSlip(in.nextInt());
            else if (c.equals("-")) pullSlip();
            else out.append(topTotal(in.nextInt())).append('\n');
        }
        System.out.print(out);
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
