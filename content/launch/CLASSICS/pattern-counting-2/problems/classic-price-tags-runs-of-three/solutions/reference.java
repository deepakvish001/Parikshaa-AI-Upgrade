import java.io.*;
import java.util.*;

public class Main {
    // Return true if the sorted tokens split into rows of 3 or more.
    static boolean canSplit(int n, int[] tokens) {
        int top = tokens[n - 1] + 4;
        int[] left = new int[top];
        int[] need = new int[top];
        for (int x : tokens) left[x]++;
        for (int x : tokens) {
            if (left[x] == 0) continue;
            left[x]--;
            if (need[x] > 0) {
                need[x]--;
                need[x + 1]++;  // viz: extend
            } else if (left[x + 1] > 0 && left[x + 2] > 0) {
                left[x + 1]--;
                left[x + 2]--;
                need[x + 3]++;  // viz: open
            } else {
                return false;
            }
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] tokens = new int[n];
        for (int i = 0; i < n; i++) tokens[i] = in.nextInt();
        System.out.println(canSplit(n, tokens) ? "YES" : "NO");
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
