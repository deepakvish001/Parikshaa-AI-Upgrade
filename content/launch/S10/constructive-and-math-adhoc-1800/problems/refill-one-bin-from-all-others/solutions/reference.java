import java.io.*;
import java.util.*;

public class Main {
    // Return the picked bins (1..k) in order, or {-1}.
    static int[] refillMoves(int k, int[] a, int[] b) {
        long difference = 0;
        int low = 0;
        for (int i = 0; i < k; i++) {
            difference += a[i] - b[i];
            low = Math.max(low, a[i] - b[i]);
        }
        if (difference != 0) return new int[] {-1};
        int rest = Math.floorMod(a[0] - b[0], k);
        for (int i = 0; i < k; i++)
            if (Math.floorMod(a[i] - b[i], k) != rest) return new int[] {-1};
        int m = low + Math.floorMod(rest - low, k);
        List<List<Integer>> due = new ArrayList<>();
        for (int step = 0; step <= m; step++) due.add(new ArrayList<>());
        for (int i = 0; i < k; i++) {
            int picks = (b[i] - a[i] + m) / k;
            for (int t = 0; t < picks; t++) due.get(Math.min(m, a[i] + k * t + 1)).add(i + 1);  // viz: deadline
        }
        int[] order = new int[m];
        int size = 0;
        for (int step = 1; step <= m; step++) {
            if (size + due.get(step).size() > step) return new int[] {-1};
            for (int bin : due.get(step)) order[size++] = bin;  // viz: serve
        }
        return order;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        int[] a = new int[k], b = new int[k];
        for (int i = 0; i < k; i++) a[i] = in.nextInt();
        for (int i = 0; i < k; i++) b[i] = in.nextInt();
        int[] order = refillMoves(k, a, b);
        if (order.length == 1 && order[0] == -1) {
            System.out.println(-1);
            return;
        }
        StringBuilder out = new StringBuilder().append(order.length).append('\n');
        for (int i = 0; i < order.length; i++) out.append(i > 0 ? " " : "").append(order[i]);
        System.out.println(out.toString().trim());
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
