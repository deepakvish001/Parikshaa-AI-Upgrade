import java.io.*;
import java.util.*;

public class Main {
    // The pile is a stack on two parallel int arrays: vals[i] is the weight of the i-th parcel from the bottom,
    // mins[i] is the lightest weight among vals[0..i]. size is the number of parcels; the top is vals[size - 1].
    static int[] vals = new int[200005], mins = new int[200005];
    static int size = 0;
    // hist is a stack of changes that can still be undone: histKind[k] is '+' or '-', histW[k] the weight.
    static char[] histKind = new char[200005];
    static int[] histW = new int[200005];
    static int histSize = 0;

    static void putOnTop(int w) {
        int low = size == 0 ? w : Math.min(w, mins[size - 1]);
        vals[size] = w;
        mins[size] = low;
        size++;
    }

    static void pushParcel(int w) {
        putOnTop(w);
        histKind[histSize] = '+'; histW[histSize++] = w;  // viz: push
    }

    static void popParcel() {
        if (size == 0) return;  // an empty pile: nothing happens and nothing is recorded
        int w = vals[--size];
        histKind[histSize] = '-'; histW[histSize++] = w;  // viz: pop
    }

    // Cancels the newest change that is still in hist. Returns its kind, or "" if there was none.
    static String undoLast() {
        if (histSize == 0) return "";  // nothing to undo
        histSize--;
        char kind = histKind[histSize];
        int w = histW[histSize];
        if (kind == '+') {
            size--;  // the parcel of that push is on top again: take it off
        } else {
            putOnTop(w);  // put the popped parcel back on top
        }
        return kind == '+' ? "push" : "pop";  // viz: undo
    }

    // The lightest weight in the pile, or -1 if the pile is empty.
    static int lightest() {
        if (size == 0) return -1;
        return mins[size - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String c = in.next();
            if (c.equals("+")) {
                pushParcel(in.nextInt());
            } else if (c.equals("-")) {
                popParcel();
            } else if (c.equals("u")) {
                undoLast();
            } else {
                int ans = lightest();
                out.append(ans == -1 ? "EMPTY" : String.valueOf(ans)).append('\n');  // viz: ask
            }
        }
        System.out.print(out);
    }
}

// Reads tokens fast. You only call in.nextInt() / in.next().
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
