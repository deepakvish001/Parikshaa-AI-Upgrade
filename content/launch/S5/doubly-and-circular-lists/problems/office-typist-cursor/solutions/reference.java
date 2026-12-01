import java.io.*;
import java.util.*;

public class Main {
    // The text is a doubly linked list in an array pool with two sentinels:
    // node 0 is HEAD (before the first letter) and node 1 is TAIL (after the last letter).
    // cur is the node just LEFT of the cursor (HEAD when the cursor is at the start).
    static final int HEAD = 0, TAIL = 1;
    static char[] ch;
    static int[] prv, nxt;
    static int used = 2;
    static int cur = HEAD;

    static void insertChar(char c) {
        // Put a new node between cur and the node after it; the cursor moves past it.
        int node = used++;
        ch[node] = c;
        int after = nxt[cur];
        prv[node] = cur;
        nxt[node] = after;
        nxt[cur] = node;
        prv[after] = node;
        cur = node;  // viz: insert
    }

    static void backspace() {
        // Remove the node left of the cursor, if there is one (cur is not HEAD).
        if (cur == HEAD) return;
        int before = prv[cur];
        int after = nxt[cur];
        nxt[before] = after;
        prv[after] = before;
        cur = before;  // viz: back
    }

    static void moveLeft() {
        if (cur != HEAD) {
            cur = prv[cur];  // viz: left
        }
    }

    static void moveRight() {
        if (nxt[cur] != TAIL) {
            cur = nxt[cur];  // viz: right
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        ch = new char[n + 2];
        prv = new int[n + 2];
        nxt = new int[n + 2];
        prv[HEAD] = -1;
        nxt[HEAD] = TAIL;
        prv[TAIL] = HEAD;
        nxt[TAIL] = -1;
        for (int i = 0; i < n; i++) {
            String cmd = in.next();
            if (cmd.equals("I")) insertChar(in.next().charAt(0));
            else if (cmd.equals("B")) backspace();
            else if (cmd.equals("L")) moveLeft();
            else moveRight();
        }
        StringBuilder text = new StringBuilder();
        for (int k = nxt[HEAD]; k != TAIL; k = nxt[k]) text.append(ch[k]);
        System.out.println(text.length() == 0 ? "EMPTY" : text.toString());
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
