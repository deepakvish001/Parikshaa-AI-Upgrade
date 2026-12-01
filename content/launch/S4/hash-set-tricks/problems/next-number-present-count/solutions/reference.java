import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        // The set answers "is room r taken by anyone?" in O(1) on average.
        // Rooms are at most 10^9, so x + 1 is at most 10^9 + 1 and fits in an int.
        HashSet<Integer> have = new HashSet<>(2 * n);
        for (int v : a) have.add(v);
        int count = 0, alone = 0;  // alone: students whose next room is empty
        // Loop over the list, not the set: every student counts, so repeated rooms count again.
        for (int i = 0; i < n; i++) {
            int x = a[i];
            if (have.contains(x + 1)) {
                count++;  // viz: yes
            } else {
                alone++;  // viz: no
            }
        }
        System.out.println(count);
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
