import java.io.*;
import java.util.*;

public class Main {
    // Return the 1-based index of the first clashing entry, or 0.
    static int firstClash(int[] first, int[] second) {
        int n = first.length;
        int[] where = new int[n + 1], stack = new int[n];
        for (int i = 0; i < n; i++) where[second[i]] = i;
        boolean[] used = new boolean[n + 1];
        int top = 0, wall = -1, open = 0;
        for (int k = 0; k < n; k++) {
            int p = where[first[k]];
            while (top > 0 && stack[top - 1] < p) wall = stack[--top];
            used[p] = true;
            while (used[open]) open++;
            if (open < wall) return k + 1;
            stack[top++] = p;  // viz: open
        }
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] first = new int[n];
        int[] second = new int[n];
        for (int i = 0; i < n; i++) first[i] = in.nextInt();
        for (int i = 0; i < n; i++) second[i] = in.nextInt();
        System.out.println(firstClash(first, second));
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
