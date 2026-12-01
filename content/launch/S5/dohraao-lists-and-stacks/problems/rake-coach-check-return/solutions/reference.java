import java.io.*;
import java.util.*;

public class Main {
    // The rake is a doubly linked list kept in two arrays: prv[x] and nxt[x] are the coaches in front
    // of and behind coach x. Coach 0 is the engine (a sentinel at the front) and coach n + 1 is a
    // sentinel at the far end, so no coach needs a special case.
    // The pit line is a dead end: the coach sent last comes back first, so the coaches out are a stack
    // (an int array with a top index, so no Integer boxes are made).
    static int n;
    static int[] prv, nxt, pit;
    static int top = 0;

    static void detachCoach(int x) {
        int a = prv[x], b = nxt[x];
        nxt[a] = b;  // unlink x: its neighbours now point at each other
        prv[b] = a;
        // x itself keeps prv[x] = a and nxt[x] = b: that is where it must come back.
        pit[top++] = x;  // viz: detach
    }

    // Returns the coach that came back, or 0 if the pit line was empty.
    static int putBack() {
        if (top == 0) return 0;
        int x = pit[--top];
        // Every coach that left after x has already come back, so prv[x] and nxt[x] are next to each other again.
        int a = prv[x], b = nxt[x];
        nxt[a] = x;
        prv[b] = x;
        return x;  // viz: back
    }

    static int[] neighbours(int x) {
        int front = prv[x];  // 0 is the engine: no coach in front
        int behind = nxt[x];
        if (behind == n + 1) behind = 0;  // the end sentinel: no coach behind
        return new int[] {front, behind};  // viz: ask
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        n = in.nextInt();
        int q = in.nextInt();
        prv = new int[n + 2];
        nxt = new int[n + 2];
        pit = new int[q + 1];
        for (int i = 0; i <= n + 1; i++) {
            prv[i] = i - 1;
            nxt[i] = i + 1;
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String c = in.next();
            if (c.equals("D")) {
                detachCoach(in.nextInt());
            } else if (c.equals("R")) {
                putBack();
            } else {
                int[] ab = neighbours(in.nextInt());
                out.append(ab[0]).append(' ').append(ab[1]).append('\n');
            }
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
