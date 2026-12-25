import java.io.*;
import java.util.*;

public class Main {
    // Halt where the walk from head enters its circle, or 0 if the road ends.
    static int entryHalt(int[] nxt, int head) {
        int slow = head, fast = head;
        while (true) {
            if (fast == 0 || nxt[fast] == 0) return 0;
            slow = nxt[slow]; fast = nxt[nxt[fast]];  // viz: race
            if (fast != 0 && slow == fast) break;
        }
        slow = head;
        while (slow != fast) {
            slow = nxt[slow];
            fast = nxt[fast];
        }
        return slow;
    }

    static int stepsTo(int[] nxt, int head, int stop) {
        int steps = 0;
        while (head != stop) {
            head = nxt[head];
            steps++;
        }
        return steps;
    }
    // nxt[h] is the halt after h, 0 if the road ends. nxt[0] is unused.
    static int firstShared(int[] nxt, int a, int b) {
        int inA = entryHalt(nxt, a), inB = entryHalt(nxt, b);
        if ((inA == 0) != (inB == 0)) return 0;
        if (inA != inB) {
            int at = nxt[inA];
            while (at != inA && at != inB) at = nxt[at];
            return at == inB ? inA : 0;
        }
        int extra = stepsTo(nxt, a, inA) - stepsTo(nxt, b, inB);
        int x = a, y = b;
        while (extra > 0) { x = nxt[x]; extra--; }  // viz: skip
        while (extra < 0) { y = nxt[y]; extra++; }
        while (x != y) { x = nxt[x]; y = nxt[y]; }  // viz: pair
        return x;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), a = in.nextInt(), b = in.nextInt();
            int[] nxt = new int[n + 1];
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            out.append(firstShared(nxt, a, b)).append('\n');
        }
        System.out.print(out);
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
