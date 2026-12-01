import java.io.*;
import java.util.*;

public class Main {
    // Wrong: recurses with start + 1 instead of i + 1. After taking a[i], the next item can
    // come from before i (or be a[i] itself again), so items are reused and orders come out
    // unsorted or repeated.
    static int found = 0;

    static void buildOrders(int[] a, int start, int left, ArrayList<Integer> cur, StringBuilder out) {
        if (left == 0) {
            for (int j = 0; j < cur.size(); j++) {
                if (j > 0) out.append(' ');
                out.append(cur.get(j));
            }
            out.append('\n');
            found++;
            return;
        }
        for (int i = start; i < a.length; i++) {
            if (i > start && a[i] == a[i - 1]) continue;
            if (a[i] > left) break;
            cur.add(a[i]);
            buildOrders(a, start + 1, left - a[i], cur, out);
            cur.remove(cur.size() - 1);
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] a = new int[n];
        for (int j = 0; j < n; j++) a[j] = in.nextInt();
        Arrays.sort(a);
        StringBuilder out = new StringBuilder();
        buildOrders(a, 0, k, new ArrayList<>(), out);
        out.append(found).append('\n');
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
