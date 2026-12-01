import java.io.*;
import java.util.*;

public class Main {
    // All digit nodes live in one array pool: node k holds the digit val[k] and the link nxt[k] (-1 = none).
    static int[] val = new int[1 << 19], nxt = new int[1 << 19];
    static int used = 0;

    static int newNode(int d) {
        val[used] = d;
        nxt[used] = -1;
        return used++;
    }

    // Build a list from the digits in list order (units digit first) and return its head.
    static int buildList(int[] digits) {
        int dummy = newNode(0), tail = dummy;
        for (int d : digits) {
            int k = newNode(d);
            nxt[tail] = k;
            tail = k;
        }
        return nxt[dummy];
    }

    // a and b are the heads of two digit lists, units digit first. Returns the head of a new
    // list with the digits of the sum, units digit first. A dummy head and a tail make each
    // append O(1).
    static int addLists(int a, int b) {
        int dummy = newNode(0), tail = dummy;
        int carry = 0;
        while (a != -1 || b != -1) {
            int s = carry;
            if (a != -1) {
                s += val[a];
                a = nxt[a];
            }
            if (b != -1) {
                s += val[b];
                b = nxt[b];
            }
            carry = s / 10;
            int k = newNode(s % 10);
            nxt[tail] = k;
            tail = k;  // viz: digit
        }
        if (carry > 0) {
            int k = newNode(carry);
            nxt[tail] = k;
            tail = k;  // viz: carry
        }
        return nxt[dummy];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int la = in.nextInt(), lb = in.nextInt();
            int[] da = new int[la], db = new int[lb];
            for (int i = 0; i < la; i++) da[i] = in.nextInt();
            for (int i = 0; i < lb; i++) db[i] = in.nextInt();
            used = 0;
            int a = buildList(da), b = buildList(db);
            int head = addLists(a, b);
            for (int k = head; k != -1; k = nxt[k]) out.append((char) ('0' + val[k])).append(nxt[k] != -1 ? ' ' : '\n');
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
