import java.io.*;
import java.util.*;

public class Main {
    static class OpenApps {
        // A circle through node 0: nxt[0] is the newest app, prv[0] the oldest.
        private final int limit;
        private int used = 0;
        private final int[] prv = new int[100001];
        private final int[] nxt = new int[100001];
        private final boolean[] open = new boolean[100001];

        OpenApps(int limit) {
            this.limit = limit;
        }

        private void takeOut(int x) {
            nxt[prv[x]] = nxt[x];
            prv[nxt[x]] = prv[x];
        }

        private void putFirst(int x) {
            prv[x] = 0;
            nxt[x] = nxt[0];
            prv[nxt[0]] = x;
            nxt[0] = x;
        }

        int openApp(int app) {
            int closed = -1;
            if (open[app]) {
                takeOut(app);
                putFirst(app);
            } else {
                open[app] = true;
                putFirst(app);
                used++;
                if (used > limit) {
                    closed = prv[0];
                    closeApp(closed);
                }
            }
            return closed;  // viz: open
        }

        int closeApp(int app) {
            if (!open[app]) return 0;
            takeOut(app);
            open[app] = false;
            used--;
            return 1;  // viz: close
        }

        int previousApp() {
            return used < 2 ? -1 : nxt[nxt[0]];  // viz: prev
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        OpenApps phone = new OpenApps(in.nextInt());
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("P")) out.append(phone.previousApp()).append('\n');
            else if (op.equals("O")) out.append(phone.openApp(in.nextInt())).append('\n');
            else out.append(phone.closeApp(in.nextInt())).append('\n');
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
