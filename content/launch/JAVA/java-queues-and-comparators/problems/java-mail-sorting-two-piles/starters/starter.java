import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        MailPile[] piles = { new MailPile(), new MailPile() };
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            int t = in.nextInt() - 1;
            if (op.equals("push")) piles[t].push(in.next());
            else if (op.equals("pop")) out.append(piles[t].pop()).append('\n');
            else if (op.equals("top")) out.append(piles[t].top()).append('\n');
            else if (op.equals("move")) out.append(piles[t].moveTo(piles[1 - t])).append('\n');
            else out.append(piles[t].listing()).append('\n');
        }
        out.append(piles[0].size()).append(' ').append(piles[1].size());
        System.out.println(out);
    }
}

// Write the class MailPile here.
class MailPile {
    void push(String name) {}
    String pop() { return ""; }
    String top() { return ""; }
    String moveTo(MailPile other) { return ""; }
    String listing() { return ""; }
    int size() { return 0; }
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
