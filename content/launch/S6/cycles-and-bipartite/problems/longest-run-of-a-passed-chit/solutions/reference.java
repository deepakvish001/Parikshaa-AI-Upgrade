import java.io.*;
import java.util.*;

public class Main {
    // to[i] is the student who gets the chit from i. Return {run, student}.
    static int[] longestChit(int n, int[] to) {
        int[] run = new int[n + 1], pos = new int[n + 1], path = new int[n + 1];
        for (int s = 1; s <= n; s++) {
            int u = s, size = 0;
            while (run[u] == 0 && pos[u] == 0) {
                path[size++] = u;
                pos[u] = size;
                u = to[u];
            }
            if (run[u] == 0) {
                int first = pos[u];
                int length = size - first + 1;
                while (size >= first) {
                    int v = path[--size];
                    run[v] = length;  // viz: loop
                }
            }
            while (size > 0) {
                int v = path[--size];
                run[v] = run[to[v]] + 1;  // viz: tail
            }
        }
        int who = 1;
        for (int s = 2; s <= n; s++)
            if (run[s] > run[who]) who = s;
        return new int[] {run[who], who};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] to = new int[n + 1];
        for (int i = 1; i <= n; i++) to[i] = in.nextInt();
        int[] answer = longestChit(n, to);
        System.out.println(answer[0] + " " + answer[1]);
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
