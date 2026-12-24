import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] is the next airport of i, for i = 1..n. Return {home airports, loops}.
    static int[] returnLoops(int n, int[] nxt) {
        int[] landing = new int[n + 1];
        int[] todo = new int[n + 1];
        int top = 0;
        for (int i = 1; i <= n; i++) landing[nxt[i]]++;
        for (int i = 1; i <= n; i++)
            if (landing[i] == 0) todo[top++] = i;
        while (top > 0) {
            int a = todo[--top];
            int b = nxt[a];
            landing[b]--;  // viz: drop
            if (landing[b] == 0) todo[top++] = b;
        }
        int home = 0, loops = 0;
        for (int s = 1; s <= n; s++) {
            if (landing[s] <= 0) continue;
            loops++;
            int at = s;
            while (landing[at] > 0) {
                landing[at] = 0;
                home++;  // viz: walk
                at = nxt[at];
            }
        }
        return new int[] {home, loops};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] nxt = new int[n + 1];
        for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
        int[] answer = returnLoops(n, nxt);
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
