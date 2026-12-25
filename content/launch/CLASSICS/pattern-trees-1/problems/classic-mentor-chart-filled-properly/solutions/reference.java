import java.io.*;
import java.util.*;

public class Main {
    // left[i] and right[i] are the juniors of student i, 0 for none.
    static boolean isComplete(int n, int[] left, int[] right) {
        int[] order = new int[n + 1];
        int size = 0;
        order[size++] = 1;
        boolean gap = false;
        for (int i = 0; i < size; i++) {
            int node = order[i];
            int[] kids = {left[node], right[node]};
            for (int child : kids) {
                if (child == 0) {  // viz: look
                    gap = true;
                } else if (gap) {
                    return false;
                } else {
                    order[size++] = child;
                }
            }
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] left = new int[n + 1], right = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            left[i] = in.nextInt();
            right[i] = in.nextInt();
        }
        System.out.println(isComplete(n, left, right) ? "YES" : "NO");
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
