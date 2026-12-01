import java.io.*;
import java.util.*;

public class Main {
    // Follow the arrows from start. Card 0 means "no next card" (null).
    static List<Integer> walkChain(int start, int[] val, int[] nxt) {
        List<Integer> seen = new ArrayList<>();
        int cur = start;  // viz: start
        while (cur != 0) {
            // cur is a real card here, so reading val[cur] and nxt[cur] is safe.
            seen.add(val[cur]);  // viz: visit
            cur = nxt[cur];
        }
        return seen;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int s = in.nextInt();
        // Index 0 is the null card: it is never read, it only keeps the cards at 1..n.
        int[] val = new int[n + 1];
        int[] nxt = new int[n + 1];
        for (int i = 1; i <= n; i++) val[i] = in.nextInt();
        for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
        List<Integer> seen = walkChain(s, val, nxt);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < seen.size(); i++) {
            if (i > 0) out.append(' ');
            out.append(seen.get(i));
        }
        out.append('\n');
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
