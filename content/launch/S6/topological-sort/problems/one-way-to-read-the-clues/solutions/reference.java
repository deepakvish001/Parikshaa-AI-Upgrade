import java.io.*;
import java.util.*;

public class Main {
    // Return {kind, step}: kind 0 impossible, 1 unique (order filled), 2 many.
    static int[] readingOrder(int n, int[] u, int[] v, int[] order) {
        List<List<Integer>> after = new ArrayList<>();
        for (int i = 0; i <= n; i++) after.add(new ArrayList<>());
        int[] waiting = new int[n + 1];
        for (int i = 0; i < u.length; i++) {
            after.get(u[i]).add(v[i]);
            waiting[v[i]]++;
        }
        int[] ready = new int[n];
        int top = 0, done = 0, step = 0;
        for (int x = 1; x <= n; x++)
            if (waiting[x] == 0) ready[top++] = x;
        while (top > 0) {
            if (top > 1 && step == 0) step = done + 1;
            int note = ready[--top];
            order[done++] = note;  // viz: read
            for (int w : after.get(note))
                if (--waiting[w] == 0) ready[top++] = w;
        }
        if (done < n) return new int[] {0, 0};
        return new int[] {step > 0 ? 2 : 1, step};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        int[] order = new int[n];
        int[] res = readingOrder(n, u, v, order);
        if (res[0] == 0) System.out.println("IMPOSSIBLE");
        else if (res[0] == 2) System.out.println("MANY " + res[1]);
        else {
            StringBuilder out = new StringBuilder();
            for (int x : order) out.append(x).append(' ');
            System.out.println("UNIQUE");
            System.out.println(out.toString().trim());
        }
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
