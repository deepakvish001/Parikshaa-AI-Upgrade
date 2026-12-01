import java.io.*;
import java.util.*;

public class Main {
    // Turns every arrow of the chain from head around and returns the new head (0 = empty chain).
    static int reverseChain(int[] nxt, int head) {
        int prev = 0, cur = head;
        while (cur != 0) {
            int after = nxt[cur];
            nxt[cur] = prev;
            prev = cur;
            cur = after;
        }
        return prev;
    }

    // val[i] is the digit on slip i, nxt[i] the next slip (0 = none); both numbers start with the most
    // significant digit. Slots freeSlot, freeSlot + 1, ... are unused: the slips of the sum are made there.
    // Returns the first slip of the sum, most significant digit first.
    static int addLists(int[] val, int[] nxt, int headA, int headB, int freeSlot) {
        int a = reverseChain(nxt, headA);  // now the units digit comes first
        int b = reverseChain(nxt, headB);
        int dummy = freeSlot++;  // a dummy slip before the sum, so appending needs no special case
        nxt[dummy] = 0;
        int tail = dummy, carry = 0;
        while (a != 0 || b != 0 || carry != 0) {
            int s = carry;
            if (a != 0) {
                s += val[a];
                a = nxt[a];
            }
            if (b != 0) {
                s += val[b];
                b = nxt[b];
            }
            int node = freeSlot++;
            val[node] = s % 10;
            nxt[node] = 0;
            carry = s / 10;
            nxt[tail] = node;  // viz: digit
            tail = node;
        }
        int headSum = reverseChain(nxt, nxt[dummy]);  // viz: done
        return headSum;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), ha = in.nextInt();
            int[] av = new int[n], an = new int[n];
            for (int i = 0; i < n; i++) av[i] = in.nextInt();
            for (int i = 0; i < n; i++) an[i] = in.nextInt();
            int m = in.nextInt(), hb = in.nextInt();
            int[] bv = new int[m], bn = new int[m];
            for (int j = 0; j < m; j++) bv[j] = in.nextInt();
            for (int j = 0; j < m; j++) bn[j] = in.nextInt();
            int size = n + m + Math.max(n, m) + 3;
            int[] val = new int[size], nxt = new int[size];
            for (int i = 0; i < n; i++) {  // slips of the first number are 1..n
                val[i + 1] = av[i];
                nxt[i + 1] = an[i];
            }
            for (int j = 0; j < m; j++) {  // slips of the second number are n + 1 .. n + m
                val[n + j + 1] = bv[j];
                nxt[n + j + 1] = bn[j] != 0 ? bn[j] + n : 0;
            }
            int head = addLists(val, nxt, ha, hb + n, n + m + 1);
            for (int cur = head; cur != 0; cur = nxt[cur]) out.append((char) ('0' + val[cur]));
            out.append('\n');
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
