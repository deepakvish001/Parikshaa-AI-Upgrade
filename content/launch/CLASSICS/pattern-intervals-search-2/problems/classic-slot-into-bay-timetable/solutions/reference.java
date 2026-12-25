import java.io.*;
import java.util.*;

public class Main {
    static List<int[]> addBooking(int[][] slots, int s, int e) {
        List<int[]> result = new ArrayList<>();
        int i = 0, n = slots.length;
        while (i < n && slots[i][1] < s) {
            result.add(slots[i]);  // viz: before
            i++;
        }
        while (i < n && slots[i][0] <= e) {
            s = Math.min(s, slots[i][0]); e = Math.max(e, slots[i][1]);  // viz: join
            i++;
        }
        result.add(new int[] {s, e});
        while (i < n) {
            result.add(slots[i]);  // viz: after
            i++;
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] slots = new int[n][2];
        for (int i = 0; i < n; i++) {
            slots[i][0] = in.nextInt();
            slots[i][1] = in.nextInt();
        }
        int s = in.nextInt(), e = in.nextInt();
        List<int[]> result = addBooking(slots, s, e);
        StringBuilder out = new StringBuilder().append(result.size()).append('\n');
        for (int[] p : result) out.append(p[0]).append(' ').append(p[1]).append('\n');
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
