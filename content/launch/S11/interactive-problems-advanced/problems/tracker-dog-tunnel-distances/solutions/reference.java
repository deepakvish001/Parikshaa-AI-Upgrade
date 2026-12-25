import java.io.*;
import java.util.*;

public class Main {
    static int[] up;
    static int secretRoom = 1, used = 0, limit = 0;

    static int ask(int v) {
        if (++used > limit) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        int a = v, b = secretRoom, steps = 0;
        while (a != b) {
            if (a > b) a = up[a];
            else b = up[b];
            steps++;
        }
        return steps;
    }

    static int findRoom(int n, int[] parent) {
        int[] size = new int[n + 1], heavy = new int[n + 1], light = new int[n + 1], depth = new int[n + 1];
        Arrays.fill(size, 1);
        for (int v = n; v > 1; v--) {
            int p = parent[v];
            size[p] += size[v];
            if (heavy[p] == 0) heavy[p] = v;
            else if (size[v] > size[heavy[p]]) {
                light[p] = heavy[p];
                heavy[p] = v;
            } else light[p] = v;
        }
        for (int v = 2; v <= n; v++) depth[v] = depth[parent[v]] + 1;
        int d = ask(1);
        int top = 1;
        int[] path = new int[n];
        while (depth[top] < d) {
            int length = 0;
            for (int v = top; v != 0; v = heavy[v]) path[length++] = v;
            int end = path[length - 1];
            int meet = (d + depth[end] - ask(end)) / 2;  // viz: down
            int room = path[meet - depth[top]];
            if (meet == d) return room;
            top = light[room];  // viz: turn
        }
        return top;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        secretRoom = in.nextInt();
        up = new int[n + 1];
        for (int i = 2; i <= n; i++) up[i] = in.nextInt();
        limit = 32 - Integer.numberOfLeadingZeros(n);
        System.out.println(findRoom(n, up));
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
