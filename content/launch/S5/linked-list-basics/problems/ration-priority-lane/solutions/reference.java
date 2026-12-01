import java.io.*;
import java.util.*;

public class Main {
    // The pool: node i has card number val[i] and next node nxt[i]; node 0 is null.
    // head is the person at the counter, tail the last person in the line (0 when the line is empty).
    static int[] val, nxt;
    static int used, head, tail;

    static int newNode(int v, int next) {
        used++;
        val[used] = v;
        nxt[used] = next;
        return used;
    }

    static void join(int v) {
        int node = newNode(v, 0);  // the new person is the last one: next is null
        if (head == 0) head = node;  // the line was empty: the new person is also the first
        else nxt[tail] = node;
        tail = node;  // viz: join
    }

    static void vip(int v) {
        int node = newNode(v, head);  // the new person stands in front of the old first person
        head = node;  // viz: vip
        if (tail == 0) tail = node;  // the line was empty: the new person is also the last
    }

    // Returns the card served, or 0 when the line is empty.
    static int serve() {
        if (head == 0) return 0;
        int node = head;
        head = nxt[node];  // viz: serve
        if (head == 0) {
            tail = 0;  // viz: reset
        }
        return val[node];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int q = in.nextInt();
            val = new int[q + 1];
            nxt = new int[q + 1];
            used = 0;
            head = 0;
            tail = 0;
            for (int i = 0; i < q; i++) {
                String op = in.next();
                if (op.equals("join")) join(in.nextInt());
                else if (op.equals("vip")) vip(in.nextInt());
                else {
                    int got = serve();
                    out.append(got != 0 ? String.valueOf(got) : "empty").append('\n');
                }
            }
            if (head == 0) out.append("empty");
            for (int cur = head; cur != 0; cur = nxt[cur]) {
                out.append(val[cur]);
                if (nxt[cur] != 0) out.append(' ');
            }
            out.append('\n');
        }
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
