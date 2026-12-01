import java.io.*;
import java.util.*;

public class Main {
    static long moves = 0;

    // The usual merge of two sorted lists. It writes a.length + b.length numbers.
    static int[] mergeTwo(int[] a, int[] b) {
        int[] out = new int[a.length + b.length];
        int i = 0, j = 0, w = 0;
        while (i < a.length && j < b.length) {
            if (a[i] <= b[j]) out[w++] = a[i++];
            else out[w++] = b[j++];
        }
        while (i < a.length) out[w++] = a[i++];
        while (j < b.length) out[w++] = b[j++];
        return out;
    }

    // Merge in rounds: pairs (1, 2), (3, 4), ... ; an odd last list waits, at the end, for free.
    // Returns the one sorted list; adds every number written to moves.
    static int[] mergeRounds(List<int[]> lists) {
        moves = 0;
        while (lists.size() > 1) {
            List<int[]> nxt = new ArrayList<>();
            // Mistake: the odd last list is put at the FRONT of the next round, not at the end,
            // so every pair in the next round is shifted by one and the moves change.
            if (lists.size() % 2 == 1) nxt.add(lists.get(lists.size() - 1));
            for (int t = 0; t + 1 < lists.size(); t += 2) {
                long cost = (long) lists.get(t).length + lists.get(t + 1).length;
                nxt.add(mergeTwo(lists.get(t), lists.get(t + 1)));
                moves += cost;
            }
            lists = nxt;
        }
        return lists.get(0);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        List<int[]> lists = new ArrayList<>();
        for (int q = 0; q < k; q++) {
            int m = in.nextInt();
            int[] l = new int[m];
            for (int x = 0; x < m; x++) l[x] = in.nextInt();
            lists.add(l);
        }
        int[] merged = mergeRounds(lists);
        StringBuilder out = new StringBuilder();
        for (int p = 0; p < merged.length; p++) {
            if (p > 0) out.append(' ');
            out.append(merged[p]);
        }
        out.append('\n').append(moves).append('\n');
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
