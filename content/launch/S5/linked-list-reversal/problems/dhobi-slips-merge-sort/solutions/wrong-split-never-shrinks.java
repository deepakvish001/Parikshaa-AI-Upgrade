import java.io.*;
import java.util.*;

public class Main {
    // Merges two sorted chains a and b (0 = empty) and returns the head. Slot 0 is the dummy: nxt[0] collects
    // the merged chain. On equal room numbers the slip from a (the left half) goes first, so equal slips
    // keep their old order.
    static int mergeChains(int[] val, int[] nxt, int a, int b) {
        int tail = 0;
        while (a != 0 && b != 0) {
            if (val[b] < val[a]) {
                nxt[tail] = b;
                tail = b;
                b = nxt[b];
            } else {
                nxt[tail] = a;
                tail = a;
                a = nxt[a];
            }
        }
        nxt[tail] = a != 0 ? a : b;
        return nxt[0];
    }

    // Sorts the chain from head by val, stable, by relinking. Returns the new head.
    static int sortList(int[] val, int[] nxt, int head) {
        if (head == 0 || nxt[head] == 0) {
            return head;
        }
        // BUG: fast starts at head, not at head's next. For two slips slow moves to the second slip, the
        // right half is empty, and the call on the left half is the same two-slip call again, forever.
        int slow = head, fast = head;
        while (fast != 0 && nxt[fast] != 0) {
            slow = nxt[slow];
            fast = nxt[nxt[fast]];
        }
        int right = nxt[slow];  // the second half starts after slow
        nxt[slow] = 0;  // cut: the first half ends at slow
        int left = sortList(val, nxt, head);
        right = sortList(val, nxt, right);
        int merged = mergeChains(val, nxt, left, right);
        return merged;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] val = new int[n + 1], nxt = new int[n + 1];
            for (int i = 1; i <= n; i++) {  // slip i hangs right before slip i + 1
                val[i] = in.nextInt();
                nxt[i] = i < n ? i + 1 : 0;
            }
            int head = sortList(val, nxt, 1);
            for (int cur = head; cur != 0; cur = nxt[cur]) {
                out.append(cur).append(nxt[cur] != 0 ? ' ' : '\n');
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
