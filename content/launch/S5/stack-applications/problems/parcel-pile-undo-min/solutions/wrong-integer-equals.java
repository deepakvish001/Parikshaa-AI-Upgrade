import java.io.*;
import java.util.*;

// WRONG: keeps the pile and a stack of minimums in Deque<Integer> and compares the two tops with ==.
// For weights above 127 the two boxed Integer objects are different objects, so == is false even when
// the values are equal; a popped minimum stays in `low` and later '?' answers are too small.
public class Main {
    static Deque<Integer> pile = new ArrayDeque<>(), low = new ArrayDeque<>();
    static Deque<int[]> hist = new ArrayDeque<>();

    static void putOnTop(int w) {
        pile.push(w);
        if (low.isEmpty() || w <= low.peek()) low.push(w);
    }

    static int takeTop() {
        if (pile.peek() == low.peek()) low.pop();  // BUG: compares objects, not values
        return pile.pop();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String c = in.next();
            if (c.equals("+")) {
                int w = in.nextInt();
                putOnTop(w);
                hist.push(new int[]{0, w});
            } else if (c.equals("-")) {
                if (pile.isEmpty()) continue;
                hist.push(new int[]{1, takeTop()});
            } else if (c.equals("u")) {
                if (hist.isEmpty()) continue;
                int[] h = hist.pop();
                if (h[0] == 0) takeTop();
                else putOnTop(h[1]);
            } else {
                out.append(pile.isEmpty() ? "EMPTY" : String.valueOf(low.peek())).append('\n');
            }
        }
        System.out.print(out);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
