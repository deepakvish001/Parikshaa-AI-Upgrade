import java.io.*;
import java.util.*;

public class Main {
    // The line lives in a ring of cap slots: the physical front is slot head, and size people follow it.
    // rev = true means "about turn" was called an odd number of times: the logical front is the physical back.
    static int cap = 1;
    static int[] a;
    static int head = 0, size = 0;
    static boolean rev = false;

    static void putAtPhysicalFront(int x) {
        // Mistake: (head - 1) % cap stays -1 when head is 0, because % in Java keeps the sign.
        head = (head - 1) % cap;
        a[head] = x;
    }

    static void putAtPhysicalBack(int x) { a[(head + size) % cap] = x; }

    static void joinFront(int x) {
        if (rev) putAtPhysicalBack(x);
        else putAtPhysicalFront(x);
        size++;
    }

    static void joinBack(int x) {
        if (rev) putAtPhysicalFront(x);
        else putAtPhysicalBack(x);
        size++;
    }

    static int takePhysicalFront() {
        int x = a[head];
        head = (head + 1) % cap;
        size--;
        return x;
    }

    static int takePhysicalBack() {
        int x = a[(head + size - 1) % cap];
        size--;
        return x;
    }

    static int leaveFront() {
        // Remove the person at the logical front and return them, or -1 if the line is empty.
        if (size == 0) return -1;
        int x = rev ? takePhysicalBack() : takePhysicalFront();
        return x;
    }

    static int leaveBack() {
        if (size == 0) return -1;
        int x = rev ? takePhysicalFront() : takePhysicalBack();
        return x;
    }

    static void aboutTurn() {
        // O(1): nobody moves, we only swap which end we call the front.
        rev = !rev;
    }

    static int personAt(long i) {
        // The i-th person from the logical front, or -1 if the line is shorter than i.
        if (i > size) return -1;
        int off = rev ? (int) (size - i) : (int) (i - 1);
        int slot = (head + off) % cap;
        return a[slot];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        cap = q;
        a = new int[cap];
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("F")) joinFront(in.nextInt());
            else if (op.equals("B")) joinBack(in.nextInt());
            else if (op.equals("f") || op.equals("b")) {
                int x = op.equals("f") ? leaveFront() : leaveBack();
                out.append(x == -1 ? "EMPTY" : String.valueOf(x)).append('\n');
            } else if (op.equals("R")) {
                aboutTurn();
            } else {
                int x = personAt(in.nextLong());
                out.append(x == -1 ? "NONE" : String.valueOf(x)).append('\n');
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
