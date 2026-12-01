import java.io.*;
import java.util.*;

public class Main {
    // Every opened page is a node in one array pool: node k has the page name[k],
    // the link back prv[k] and the link forward nxt[k] (-1 = none).
    static String[] name;
    static int[] prv, nxt;
    static int used = 0;
    static int cur = 0;

    static int newNode(String page) {
        name[used] = page;
        prv[used] = -1;
        nxt[used] = -1;
        return used++;
    }

    static String visitPage(String page) {
        // Open a new page right after the current one. nxt[cur] now points at the new
        // node, so the old forward part is cut off and can never be reached again.
        int node = newNode(page);
        prv[node] = cur;
        nxt[cur] = node;
        cur = node;  // viz: visit
        return name[cur];
    }

    static String goBack(long k) {
        // Walk back at most k pages; stop early at the first page (prv = -1).
        long steps = 0;
        while (steps < k && prv[cur] != -1) {
            cur = prv[cur];
            steps++;
        }
        String page = name[cur];  // viz: back
        return page;
    }

    static String goForward(long k) {
        // Walk forward at most k pages; stop early at the last page (nxt = -1).
        long steps = 0;
        while (steps < k && nxt[cur] != -1) {
            cur = nxt[cur];
            steps++;
        }
        String page = name[cur];  // viz: forward
        return page;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        name = new String[q + 1];
        prv = new int[q + 1];
        nxt = new int[q + 1];
        newNode("home");
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String cmd = in.next();
            String arg = in.next();
            if (cmd.equals("visit")) out.append(visitPage(arg));
            else if (cmd.equals("back")) out.append(goBack(Long.parseLong(arg)));
            else out.append(goForward(Long.parseLong(arg)));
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
