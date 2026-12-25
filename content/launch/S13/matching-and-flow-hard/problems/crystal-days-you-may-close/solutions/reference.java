import java.io.*;
import java.util.*;

public class Main {
    // Crystal i may grow on the days l[i]..r[i]. Return M and a string of n characters '0' and '1'.
    static String[] closableDays(int n, int[] l, int[] r) {
        int m = l.length;
        long[] byStart = new long[m];
        for (int i = 0; i < m; i++) byStart[i] = ((long) l[i] << 20) | i;
        Arrays.sort(byStart);
        int[] grows = new int[n + 1];  // the crystal of each day, -1 for an empty day
        Arrays.fill(grows, -1);
        PriorityQueue<Long> ready = new PriorityQueue<>();
        int at = 0, most = 0;
        for (int day = 1; day <= n; day++) {
            while (at < m && (byStart[at] >> 20) == day) {
                int i = (int) (byStart[at++] & ((1 << 20) - 1));
                ready.add(((long) r[i] << 20) | i);
            }
            while (!ready.isEmpty() && (ready.peek() >> 20) < day) ready.poll();
            if (!ready.isEmpty()) {
                grows[day] = (int) (ready.poll() & ((1 << 20) - 1));  // viz: grow
                most++;
            }
        }
        long[] busy = new long[most];
        int k = 0;
        for (int d = 1; d <= n; d++) if (grows[d] >= 0) busy[k++] = ((long) l[grows[d]] << 20) | d;
        Arrays.sort(busy);
        int size = 1;
        while (size < most) size *= 2;
        int[] last = new int[2 * size];  // largest r in the block, 0 once a crystal is taken out
        for (int j = 0; j < most; j++) last[size + j] = r[grows[(int) (busy[j] & ((1 << 20) - 1))]];
        for (int v = size - 1; v > 0; v--) last[v] = Math.max(last[2 * v], last[2 * v + 1]);
        char[] harmless = new char[n + 1];
        Arrays.fill(harmless, '0');
        int[] stack = new int[n + 1];
        int top = 0;
        for (int d = 1; d <= n; d++) {
            if (grows[d] < 0) {
                harmless[d] = '1';
                stack[top++] = d;
            }
        }
        while (top > 0) {
            int f = stack[--top];
            while (last[1] >= f) {
                int v = 1;
                while (v < size) {
                    v *= 2;
                    if (last[v] < f) v++;
                }
                long b = busy[v - size];
                if ((b >> 20) > f) break;
                int d = (int) (b & ((1 << 20) - 1));
                harmless[d] = '1';  // viz: mark
                stack[top++] = d;
                last[v] = 0;
                for (v >>= 1; v > 0; v >>= 1) last[v] = Math.max(last[2 * v], last[2 * v + 1]);
            }
        }
        return new String[] {String.valueOf(most), new String(harmless, 1, n)};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] l = new int[m], r = new int[m];
        for (int i = 0; i < m; i++) {
            l[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        String[] answer = closableDays(n, l, r);
        System.out.println(answer[0]);
        System.out.println(answer[1]);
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
