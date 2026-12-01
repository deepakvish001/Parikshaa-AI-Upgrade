// WRONG: D k always subtracts k, even when the text is shorter. The length goes negative, the next
// typing writes at a negative index and the program crashes (or a question reads a wrong cell).
import java.io.*;
import java.util.*;

public class Main {
    // The text is a stack of letters on an array: buf[0..size-1] is the text. Cells at size and beyond
    // are not part of the text, but their old letters are kept, because an undo of a delete brings them back.
    static char[] buf = new char[200005];
    static int size = 0;
    // Edits on two stacks of parallel arrays: kind 'T' (typed, covered) or 'D' (count).
    static char[] uKind = new char[200005], uTyped = new char[200005], uCovered = new char[200005];
    static int[] uCount = new int[200005];
    static int uTop = 0;
    static char[] rKind = new char[200005], rTyped = new char[200005], rCovered = new char[200005];
    static int[] rCount = new int[200005];
    static int rTop = 0;

    // Write c at position size and grow the text by one. Return the letter that was there before.
    static char put(char c) {
        char old = buf[size];
        buf[size] = c;
        size++;
        return old;
    }

    static void pushUndo(char kind, char typed, char covered, int count) {
        uKind[uTop] = kind; uTyped[uTop] = typed; uCovered[uTop] = covered; uCount[uTop] = count; uTop++;
    }

    static void typeChar(char c) {
        char old = put(c);
        pushUndo('T', c, old, 0);
        rTop = 0;
    }

    static void deleteLast(long k) {
        int d = (int) k;  // BUG: not limited to the length of the text, and D on an empty text is recorded
        size -= d;  // the letters stay in buf; they are just outside the text now
        pushUndo('D', (char) 0, (char) 0, d);
        rTop = 0;
    }

    static void undo() {
        if (uTop == 0) return;
        uTop--;
        if (uKind[uTop] == 'T') {
            size--;
            buf[size] = uCovered[uTop];  // put back the letter the typing covered
        } else {
            size += uCount[uTop];  // the deleted letters are still in buf, untouched
        }
        rKind[rTop] = uKind[uTop]; rTyped[rTop] = uTyped[uTop]; rCovered[rTop] = uCovered[uTop]; rCount[rTop] = uCount[uTop];
        rTop++;
    }

    static void redo() {
        if (rTop == 0) return;
        rTop--;
        if (rKind[rTop] == 'T') put(rTyped[rTop]);
        else size -= rCount[rTop];
        pushUndo(rKind[rTop], rTyped[rTop], rCovered[rTop], rCount[rTop]);
    }

    static char charAt(long p) {
        if (p > size) return '-';
        return buf[(int) p - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String c = in.next();
            if (c.equals("T")) typeChar(in.next().charAt(0));
            else if (c.equals("D")) deleteLast(in.nextLong());
            else if (c.equals("U")) undo();
            else if (c.equals("R")) redo();
            else {
                char ans = charAt(in.nextLong());
                out.append(ans).append('\n');
            }
        }
        System.out.print(out);
    }
}

// Reads tokens fast. You only call in.nextInt() / in.nextLong() / in.next().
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
