import java.io.*;
import java.util.*;

public class Main {
    static int[] slotOf, headAt, nextItem, itemEdge;
    static boolean[] usedEdge;

    static void splitSlots(int n, int[] a, int[] c, int[] edges, int degree, int low) {
        if (degree == 1) {
            for (int e : edges) slotOf[e] = low;
            return;
        }
        Arrays.fill(headAt, -1);
        int items = 0;
        for (int e : edges) {
            usedEdge[e] = false;
            itemEdge[items] = e;
            nextItem[items] = headAt[a[e] - 1];
            headAt[a[e] - 1] = items++;
            itemEdge[items] = e;
            nextItem[items] = headAt[n + c[e] - 1];
            headAt[n + c[e] - 1] = items++;
        }
        int[][] halves = new int[2][edges.length / 2];
        int[] size = new int[2];
        for (int start = 0; start < 2 * n; start++) {
            int at = start, side = 0;
            while (true) {
                while (headAt[at] >= 0 && usedEdge[itemEdge[headAt[at]]]) headAt[at] = nextItem[headAt[at]];
                if (headAt[at] < 0) break;
                int e = itemEdge[headAt[at]];
                usedEdge[e] = true;
                halves[side][size[side]++] = e;  // viz: walk
                side ^= 1;
                at ^= (a[e] - 1) ^ (n + c[e] - 1);
            }
        }
        splitSlots(n, a, c, halves[0], degree / 2, low);
        splitSlots(n, a, c, halves[1], degree / 2, low + degree / 2);
    }

    // Booking i pairs assistant a[i] with customer c[i]. Return a slot (1..d) for each booking.
    static int[] assignSlots(int n, int d, int[] a, int[] c) {
        int m = n * d;
        slotOf = new int[m];
        usedEdge = new boolean[m];
        headAt = new int[2 * n];
        nextItem = new int[2 * m];
        itemEdge = new int[2 * m];
        int[] all = new int[m];
        for (int i = 0; i < m; i++) all[i] = i;
        splitSlots(n, a, c, all, d, 1);
        return slotOf;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int d = in.nextInt();
        int[] a = new int[n * d], c = new int[n * d];
        for (int i = 0; i < n * d; i++) {
            a[i] = in.nextInt();
            c[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int s : assignSlots(n, d, a, c)) out.append(s).append(' ');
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
