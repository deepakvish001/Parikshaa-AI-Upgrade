import java.io.*;
import java.util.*;

public class Main {
    // The train lives in an array with room on both sides: coaches are in train[head..tail-1].
    // Attaching at the front writes to head - 1, so the index of a coach never changes while it is attached.
    static int[] train;
    static int head = 0, tail = 0;
    static int[] at;  // coach number -> its index in train, or -1 when the coach is not attached

    static void attachFront(int x) {
        head--;
        train[head] = x;
        at[x] = head;  // viz: front
    }

    static void attachBack(int x) {
        train[tail] = x;
        at[x] = tail;  // viz: back
        tail++;
    }

    static int detachFront() {
        // Return the coach at the engine end and remove it, or -1 if the train is empty.
        if (head == tail) return -1;
        int x = train[head];
        at[x] = -1;
        head++;  // viz: detach
        return x;
    }

    static int detachBack() {
        if (head == tail) return -1;
        tail--;
        int x = train[tail];
        at[x] = -1;  // viz: detach
        return x;
    }

    static int positionOf(int x) {
        // Position from the engine, 1-based: how far the coach's index is from head, plus 1.
        if (at[x] == -1) return -1;
        int pos = at[x] - head + 1;  // viz: pos
        return pos;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        train = new int[2 * q + 2];
        head = tail = q + 1;
        at = new int[100001];
        Arrays.fill(at, -1);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("F")) attachFront(in.nextInt());
            else if (op.equals("B")) attachBack(in.nextInt());
            else if (op.equals("P")) {
                int r = positionOf(in.nextInt());
                out.append(r == -1 ? "GONE" : String.valueOf(r)).append('\n');
            } else {
                int x = op.equals("f") ? detachFront() : detachBack();
                out.append(x == -1 ? "EMPTY" : String.valueOf(x)).append('\n');
            }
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
