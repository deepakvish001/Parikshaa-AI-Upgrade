import java.io.*;
import java.util.*;

public class Main {
    // An action is a number: 0..6 = that many runs, 7 = a wicket.
    static final int OUT = 7;
    static int score = 0, wk = 0;
    // Two stacks on arrays: undoSt[0..uz-1] can be undone, redoSt[0..rz-1] can be redone.
    static int[] undoSt = new int[50000], redoSt = new int[50000];
    static int uz = 0, rz = 0;

    // Do the action (sign = 1) or reverse it (sign = -1).
    static void applyAction(int a, int sign) {
        if (a == OUT) wk += sign;
        else score += sign * a;
    }

    static void newAction(int a) {
        applyAction(a, 1);
        undoSt[uz++] = a;
        rz = 0;  // viz: do
    }

    static void undo() {
        if (uz == 0) return;  // viz: none
        int a = undoSt[--uz];
        applyAction(a, -1);
        redoSt[rz++] = a;  // viz: undo
    }

    static void redo() {
        if (rz == 0) return;  // viz: none
        int a = redoSt[--rz];
        applyAction(a, 1);
        undoSt[uz++] = a;  // viz: redo
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String cmd = in.next();
            if (cmd.equals("run")) newAction(in.nextInt());
            else if (cmd.equals("out")) newAction(OUT);
            else if (cmd.equals("undo")) undo();
            else redo();
            out.append(score).append('/').append(wk).append('\n');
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
