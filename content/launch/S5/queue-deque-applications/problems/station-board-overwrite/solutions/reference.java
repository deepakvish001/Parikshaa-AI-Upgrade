import java.io.*;
import java.util.*;

public class Main {
    static int n;
    static int[] slots;
    static int front = 0, count = 0;

    static void addNumber(int x) {
        // The next free slot is front + count, wrapped with % n.
        int rear = (front + count) % n;
        slots[rear] = x;
        if (count == n) {
            // Full: rear was the oldest number's slot, so x replaced it and the oldest is now the next slot.
            front = (front + 1) % n;  // viz: overwrite
        } else {
            count++;  // viz: add
        }
    }

    static int dropOldest() {
        // Return the oldest number and remove it, or -1 when the board is empty.
        if (count == 0) return -1;
        int x = slots[front];
        front = (front + 1) % n;
        count--;  // viz: drop
        return x;
    }

    static int kthOldest(long k) {
        // Only the count numbers from front are real; a bigger k has no answer.
        if (k > count) return -1;
        int slot = (int) ((front + k - 1) % n);
        return slots[slot];  // viz: get
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        n = in.nextInt();
        int q = in.nextInt();
        slots = new int[n];
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("A")) {
                addNumber(in.nextInt());
            } else if (op.equals("D")) {
                int x = dropOldest();
                out.append(x == -1 ? "EMPTY" : String.valueOf(x)).append('\n');
            } else {
                int x = kthOldest(in.nextLong());
                out.append(x == -1 ? "NONE" : String.valueOf(x)).append('\n');
            }
        }
        if (count == 0) out.append("EMPTY");
        for (int i = 0; i < count; i++) {
            if (i > 0) out.append(' ');
            out.append(slots[(front + i) % n]);
        }
        out.append('\n');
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
