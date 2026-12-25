import java.io.*;
import java.util.*;

public class Main {
    // Change cards itself.
    static void tidy(LinkedList<Integer> cards, int cap) {
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), cap = in.nextInt();
        LinkedList<Integer> cards = new LinkedList<>();
        for (int i = 0; i < n; i++) cards.add(in.nextInt());
        tidy(cards, cap);
        StringBuilder out = new StringBuilder();
        out.append(cards.size()).append('\n');
        if (cards.isEmpty()) out.append('-');
        boolean first = true;
        for (int card : cards) {
            if (!first) out.append(' ');
            out.append(card);
            first = false;
        }
        System.out.println(out);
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
