import java.io.*;
import java.util.*;

public class Main {
    // left[v] and right[v] are the assistants of v (0 for none). Return nxt of size n + 1.
    static int[] neighbours(int n, int[] left, int[] right) {
        int[] nxt = new int[n + 1];
        int head = 1;
        while (head != 0) {
            int first = 0, last = 0;
            for (int person = head; person != 0; person = nxt[person]) {
                for (int child : new int[] {left[person], right[person]}) {
                    if (child == 0) continue;
                    if (last != 0) nxt[last] = child;
                    else first = child;
                    last = child;  // viz: take
                }
            }
            head = first;
        }
        return nxt;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] left = new int[n + 1];
        int[] right = new int[n + 1];
        for (int v = 1; v <= n; v++) {
            left[v] = in.nextInt();
            right[v] = in.nextInt();
        }
        int[] nxt = neighbours(n, left, right);
        StringBuilder out = new StringBuilder();
        for (int v = 1; v <= n; v++) out.append(nxt[v]).append(' ');
        System.out.println(out.toString().trim());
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
