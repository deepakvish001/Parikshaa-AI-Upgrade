import java.io.*;
import java.util.*;

public class Main {
    // c[i] frames of colour i + 1. Return the colours in loop order, or an empty array.
    static int[] hangFrames(int[] c, int k) {
        int m = c.length, total = 0;
        for (int x : c) total += x;
        int changes = total - k;
        int[] loop = new int[total];
        if (changes == 0) {
            if (m != 1) return new int[0];
            Arrays.fill(loop, 1);
            return loop;
        }
        if (changes < Math.max(2, m)) return new int[0];
        int half = changes / 2;
        long room = 0;
        for (int x : c) room += Math.min(x, half);
        if (room < changes) return new int[0];
        int[] blocks = new int[m];
        int spare = changes - m;
        ArrayList<Integer> order = new ArrayList<>();
        for (int i = 0; i < m; i++) {
            int extra = Math.min(spare, Math.min(c[i], half) - 1);
            blocks[i] = 1 + extra;
            spare -= extra;
            order.add(i);
        }
        order.sort((a, b) -> blocks[b] - blocks[a]);
        int[] ring = new int[changes];
        int at = 0;
        for (int i : order)
            for (int t = 0; t < blocks[i]; t++) {
                ring[at] = i + 1;  // viz: place
                at += 2;
                if (at >= changes) at = 1;
            }
        boolean[] done = new boolean[m];
        int next = 0;
        for (int colour : ring) {
            int size = 1;
            if (!done[colour - 1]) {
                done[colour - 1] = true;
                size = c[colour - 1] - blocks[colour - 1] + 1;
            }
            for (int t = 0; t < size; t++) loop[next++] = colour;
        }
        return loop;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), k = in.nextInt();
        int[] c = new int[m];
        for (int i = 0; i < m; i++) c[i] = in.nextInt();
        int[] loop = hangFrames(c, k);
        StringBuilder out = new StringBuilder();
        if (loop.length == 0) out.append(-1);
        for (int i = 0; i < loop.length; i++) out.append(i > 0 ? " " : "").append(loop[i]);
        System.out.println(out);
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
