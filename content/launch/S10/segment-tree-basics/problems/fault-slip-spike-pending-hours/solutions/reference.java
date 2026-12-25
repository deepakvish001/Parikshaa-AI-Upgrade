import java.io.*;
import java.util.*;

public class Main {
    static int width;
    static int[] pushed;
    static long[] taken, hoursOf;

    static void put(int node, int v) {
        pushed[node] = v > 0 ? 1 : 0;
        taken[node] = v < 0 ? -v : 0;
        hoursOf[node] = v > 0 ? v : 0;
    }

    // hours of the k oldest slips that the block of this node leaves
    static long oldest(int node, long k) {
        long total = 0;
        while (node < width) {
            int left = 2 * node;
            long alive = pushed[left] - taken[left + 1];
            if (k <= alive) {
                node = left;
            } else {
                if (alive > 0) {
                    total += hoursOf[node] - hoursOf[left + 1];
                    k -= alive;
                }
                node = left + 1;
            }
        }
        return k > 0 ? total + hoursOf[node] : total;
    }

    static void pull(int node) {
        int left = 2 * node, right = left + 1;
        long alive = pushed[left] - taken[right];
        if (alive > 0) {
            long kept = oldest(left, alive);
            pushed[node] = (int) alive + pushed[right];
            taken[node] = taken[left];
            hoursOf[node] = hoursOf[right] + kept;
        } else {
            pushed[node] = pushed[right];
            taken[node] = taken[left] - alive;
            hoursOf[node] = hoursOf[right];
        }
    }

    // events[j] = {1, i, x} slot i becomes x, {2, l, r} question.
    static List<Long> pendingHours(int[] slot, int[][] events) {
        int n = slot.length;
        width = 1;
        while (width < n) width *= 2;
        pushed = new int[2 * width];
        taken = new long[2 * width];
        hoursOf = new long[2 * width];
        for (int i = 0; i < n; i++) put(width + i, slot[i]);
        for (int node = width - 1; node > 0; node--) pull(node);
        List<Long> answers = new ArrayList<>();
        int[] first = new int[64], last = new int[64];
        for (int[] e : events) {
            if (e[0] == 1) {
                int node = width + e[1] - 1;
                put(node, e[2]);
                for (node /= 2; node > 0; node /= 2) pull(node);
                continue;
            }
            int f = 0, g = 0;
            for (int lo = e[1] - 1 + width, hi = e[2] + width; lo < hi; lo /= 2, hi /= 2) {
                if ((lo & 1) == 1) first[f++] = lo++;
                if ((hi & 1) == 1) last[g++] = --hi;
            }
            while (g > 0) first[f++] = last[--g];
            long total = 0, waiting = 0;
            for (int i = f - 1; i >= 0; i--) {
                int node = first[i];
                long alive = pushed[node] - waiting;  // viz: block
                if (alive > 0) {
                    total += oldest(node, alive);
                    waiting = taken[node];
                } else {
                    waiting = taken[node] - alive;
                }
            }
            answers.add(total);
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] slot = new int[n];
        for (int i = 0; i < n; i++) slot[i] = in.nextInt();
        int[][] events = new int[q][3];
        for (int[] e : events)
            for (int i = 0; i < 3; i++) e[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long x : pendingHours(slot, events)) out.append(x).append('\n');
        System.out.print(out);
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
