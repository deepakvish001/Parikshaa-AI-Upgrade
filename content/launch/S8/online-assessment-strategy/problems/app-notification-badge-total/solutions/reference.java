import java.io.*;
import java.util.*;

public class Main {
    // Return the badge number after each event.
    static int[] badgeTotals(int k, char[] kind, int[] app) {
        int[] unread = new int[k + 1];
        boolean[] muted = new boolean[k + 1];
        int[] shown = new int[kind.length];
        int total = 0;
        for (int i = 0; i < kind.length; i++) {
            int a = app[i];
            if (!muted[a]) total -= unread[a];
            if (kind[i] == 'P') unread[a]++;
            else if (kind[i] == 'R') unread[a] = 0;
            else muted[a] = !muted[a];
            if (!muted[a]) total += unread[a];
            shown[i] = total;  // viz: event
        }
        return shown;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), q = in.nextInt();
        char[] kind = new char[q];
        int[] app = new int[q];
        for (int i = 0; i < q; i++) {
            kind[i] = in.next().charAt(0);
            app[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int v : badgeTotals(k, kind, app)) out.append(v).append('\n');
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
