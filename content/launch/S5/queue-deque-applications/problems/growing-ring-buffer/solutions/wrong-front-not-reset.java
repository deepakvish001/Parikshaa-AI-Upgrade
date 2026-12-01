import java.io.*;
import java.util.*;

public class Main {
    // The ring: slots (size cap), front = slot of the oldest item, count = items stored. 0 marks a free slot.
    static int[] slots;
    static int cap = 0, front = 0, count = 0;
    static long copies = 0;  // items copied by all the growths so far

    static void grow() {
        // Make a ring twice as big and copy the items in queue order into slots 0..count-1.
        int[] bigger = new int[2 * cap];
        for (int i = 0; i < count; i++) bigger[i] = slots[(front + i) % cap];
        copies += count;
        slots = bigger;
        cap = 2 * cap;
        // Mistake: the items now start at slot 0, but front keeps its old value.
    }

    static void pushItem(int x) {
        if (count == cap) grow();
        int rear = (front + count) % cap;
        slots[rear] = x;
        count++;
    }

    static int popItem() {
        // Return the oldest item and free its slot, or -1 if the ring is empty.
        if (count == 0) return -1;
        int x = slots[front];
        slots[front] = 0;
        front = (front + 1) % cap;
        count--;
        return x;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        cap = in.nextInt();
        int q = in.nextInt();
        slots = new int[cap];
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("P")) {
                pushItem(in.nextInt());
            } else {
                int x = popItem();
                out.append(x == -1 ? "EMPTY" : String.valueOf(x)).append('\n');
            }
        }
        out.append(cap).append(' ').append(front).append(' ').append(copies).append('\n');
        for (int i = 0; i < cap; i++) {
            if (i > 0) out.append(' ');
            if (slots[i] == 0) out.append('.');
            else out.append(slots[i]);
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
