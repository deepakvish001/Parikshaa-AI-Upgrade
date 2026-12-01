import java.io.*;
import java.util.*;

public class Main {
    static int[] tmp;  // one shared buffer for every merge

    // Sort order[lo..hi] (roll positions) by marks, highest first. Equal marks keep their input order.
    static void mergeSortByMarks(int[] order, int[] marks, int lo, int hi) {
        if (lo >= hi) return;
        int mid = lo + (hi - lo) / 2;
        mergeSortByMarks(order, marks, lo, mid);
        mergeSortByMarks(order, marks, mid + 1, hi);
        int i = lo, j = mid + 1, w = lo;
        while (i <= mid && j <= hi) {
            // >= : on equal marks the LEFT student goes first. The left run came earlier in the input,
            // so equal students never swap. This one character makes the sort stable.
            if (marks[order[i]] >= marks[order[j]]) tmp[w++] = order[i++];
            else tmp[w++] = order[j++];
        }
        while (i <= mid) tmp[w++] = order[i++];
        while (j <= hi) tmp[w++] = order[j++];
        for (w = lo; w <= hi; w++) order[w] = tmp[w];  // viz: merged
    }

    // order[p] is the input position of the student who is now at position p.
    static int countMoved(int[] order) {
        int moved = 0;
        for (int p = 0; p < order.length; p++)
            if (order[p] != p) moved++;  // viz: moved
        return moved;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] names = new String[n];
        int[] marks = new int[n];
        for (int q = 0; q < n; q++) {
            names[q] = in.next();
            marks[q] = in.nextInt();
        }
        int[] order = new int[n];
        for (int q = 0; q < n; q++) order[q] = q;
        tmp = new int[n];
        mergeSortByMarks(order, marks, 0, n - 1);
        StringBuilder out = new StringBuilder();
        for (int s : order) out.append(names[s]).append('\n');
        out.append(countMoved(order)).append('\n');
        System.out.print(out);
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
