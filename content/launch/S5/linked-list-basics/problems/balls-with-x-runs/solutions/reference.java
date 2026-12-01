import java.io.*;
import java.util.*;

public class Main {
    // run[i] is the runs of card i, nxt[i] the card after it (0 = none).
    // Return the positions (1 = the head) of every card with exactly x runs.
    static List<Integer> findAll(int[] run, int[] nxt, int head, int x) {
        List<Integer> found = new ArrayList<>();
        int pos = 0;
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            pos++;  // viz: look
            if (run[cur] == x) {
                found.add(pos);  // viz: hit
            }
        }
        return found;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), head = in.nextInt(), x = in.nextInt();
            int[] run = new int[n + 1], nxt = new int[n + 1];
            for (int i = 1; i <= n; i++) run[i] = in.nextInt();
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            List<Integer> found = findAll(run, nxt, head, x);
            out.append(found.size());
            for (int p : found) out.append(' ').append(p);
            out.append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
