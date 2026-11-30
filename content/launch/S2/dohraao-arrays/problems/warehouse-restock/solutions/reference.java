import java.io.*;
import java.util.*;

public class Main {
    static final int MAX_ID = 1000;
    static int[] total = new int[MAX_ID + 1];
    static boolean[] seen = new boolean[MAX_ID + 1];

    // Add up the quantity of every id, then list the ids that appeared with a total below r.
    static ArrayList<Integer> restockList(int[] ids, int[] qty, long r) {
        for (int k = 0; k < ids.length; k++) {
            int itemId = ids[k];
            total[itemId] += qty[k];  // viz: add
            seen[itemId] = true;
        }
        ArrayList<Integer> low = new ArrayList<>();
        for (int itemId = 1; itemId <= MAX_ID; itemId++) {
            if (seen[itemId]) {
                if (total[itemId] < r) low.add(itemId);
                total[itemId] = 0;  // reset this box for the next test
                seen[itemId] = false;
            }
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long r = in.nextLong();
            int[] ids = new int[n];
            int[] qty = new int[n];
            for (int k = 0; k < n; k++) {
                ids[k] = in.nextInt();
                qty[k] = in.nextInt();
            }
            ArrayList<Integer> low = restockList(ids, qty, r);
            StringBuilder line = new StringBuilder();
            for (int k = 0; k < low.size(); k++) {
                if (k > 0) line.append(' ');
                line.append(low.get(k));
            }
            if (low.isEmpty()) line.append("OK");
            out.append(line).append('\n');  // viz: print
        }
        System.out.print(out);
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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
