import java.io.*;
import java.util.*;

public class Main {
    // Returns true if the notes a[i..] can add to sum and reach exactly k.
    // cur holds the 1-based indices taken so far (one shared list). On true, cur holds the answer.
    static boolean findFirst(int[] a, int i, int sum, int k, ArrayList<Integer> cur) {
        if (i == a.length) {
            boolean ok = (sum == k);  // viz: leaf
            return ok;
        }
        // Take note i first.
        cur.add(i + 1);
        if (findFirst(a, i + 1, sum + a[i], k, cur)) {
            return true;  // viz: keep
        }
        // Taking it did not work: undo, then try skipping it.
        cur.remove(cur.size() - 1);  // viz: undo
        return findFirst(a, i + 1, sum, k, cur);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int k = in.nextInt();
            int[] a = new int[n];
            for (int j = 0; j < n; j++) a[j] = in.nextInt();
            ArrayList<Integer> cur = new ArrayList<>();
            if (findFirst(a, 0, 0, k, cur)) {
                for (int j = 0; j < cur.size(); j++) {
                    if (j > 0) out.append(' ');
                    out.append(cur.get(j));
                }
                out.append('\n');
            } else {
                out.append("-1\n");
            }
        }
        System.out.print(out);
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
