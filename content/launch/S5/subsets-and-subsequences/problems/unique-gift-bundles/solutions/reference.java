import java.io.*;
import java.util.*;

public class Main {
    // a is sorted. Adds to out every distinct way to finish cur with items from
    // a[start..] whose prices add up to exactly left, in dictionary order.
    // cur is one shared list; each bundle is written out as text when it is found.
    static int found = 0;

    static void buildBundles(int[] a, int start, int left, ArrayList<Integer> cur, StringBuilder out) {
        if (left == 0) {
            for (int j = 0; j < cur.size(); j++) {
                if (j > 0) out.append(' ');
                out.append(cur.get(j));
            }
            out.append('\n');
            found++;  // viz: found
            return;
        }
        for (int i = start; i < a.length; i++) {
            if (i > start && a[i] == a[i - 1]) {
                continue;  // viz: skip
            }
            if (a[i] > left) {
                break;  // viz: stop
            }
            cur.add(a[i]);
            buildBundles(a, i + 1, left - a[i], cur, out);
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
        buildBundles(a, 0, k, new ArrayList<>(), out);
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
