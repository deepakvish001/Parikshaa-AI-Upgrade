import java.io.*;
import java.util.*;

public class Main {
    static class Belt {
        int[] weights;
        int at = 0;
        Belt(int[] weights) { this.weights = weights; }
        boolean more() { return at < weights.length; }
        int take() { return weights[at++]; }
    }

    static class PeekingBelt {
        private final Belt belt;
        private int held = -1;
        PeekingBelt(Belt belt) { this.belt = belt; }
        int peek() {
            if (held == -1 && belt.more()) held = belt.take();
            return held;  // viz: look
        }
        int next() {
            int weight = peek();
            held = -1;  // viz: give
            return weight;
        }
        boolean hasNext() { return held != -1 || belt.more(); }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] weights = new int[n];
        for (int i = 0; i < n; i++) weights[i] = in.nextInt();
        PeekingBelt scanner = new PeekingBelt(new Belt(weights));
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("peek")) out.append(scanner.peek());
            else if (op.equals("next")) out.append(scanner.next());
            else out.append(scanner.hasNext() ? 1 : 0);
            out.append('\n');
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
