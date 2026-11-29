import java.io.*;
import java.util.*;

public class Main {
    // The p-th item (from 1) of shelf s (from 1), or -1 when shelf s has fewer than p items.
    // Every shelf has its own length, so the check uses shelf.size(), not n or a fixed width.
    static long itemAt(ArrayList<ArrayList<Long>> shelves, int s, int p) {
        ArrayList<Long> shelf = shelves.get(s - 1);
        if (p > shelf.size()) return -1;  // viz: out
        return shelf.get(p - 1);  // viz: found
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        ArrayList<ArrayList<Long>> shelves = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            int k = in.nextInt();
            ArrayList<Long> shelf = new ArrayList<>();
            for (int j = 0; j < k; j++) shelf.add(in.nextLong());
            shelves.add(shelf);  // viz: shelf
        }
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            int s = in.nextInt(), p = in.nextInt();
            long ans = itemAt(shelves, s, p);
            if (ans == -1) out.append("OUT");
            else out.append(ans);
            out.append('\n');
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
