import java.io.*;
import java.util.*;

public class Main {
    // beads is a stack in an array: the string, first bead at the bottom, the newest bead on top.
    // knots is a second stack: each save point is the length of the string when it was tied.
    // cnt[c] is how many beads of colour c are on the string; distinct counts the colours with cnt > 0.
    static final int MAXC = 100000;
    static int[] beads;
    static int len = 0;
    static int[] knots;
    static int knotTop = 0;
    static int[] cnt = new int[MAXC + 1];
    static int distinct = 0;

    static void addBead(int c) {
        beads[len++] = c;
        cnt[c]++;
        if (cnt[c] == 1) distinct++;  // a colour that was not on the string before
        int n = len;  // viz: add
    }

    static void savePoint() {
        knots[knotTop++] = len;  // viz: save
    }

    static void goBack() {
        if (knotTop == 0) return;  // no save point: nothing happens
        int mark = knots[--knotTop];  // the newest knot is used up
        // Each bead is taken off at most once in the whole run, so all goBack calls together are O(q).
        while (len > mark) {
            int c = beads[--len];
            cnt[c]--;
            if (cnt[c] == 0) distinct--;  // the last bead of this colour is gone
        }
        int n = len;  // viz: back
    }

    static int colourCount() {
        return distinct;  // viz: ask
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        beads = new int[q + 1];
        knots = new int[q + 1];
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String cmd = in.next();
            if (cmd.equals("+")) addBead(in.nextInt());
            else if (cmd.equals("S")) savePoint();
            else if (cmd.equals("B")) goBack();
            else out.append(colourCount()).append('\n');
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
