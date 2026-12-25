import java.io.*;
import java.util.*;

public class Main {
    // line i is t[i], u[i], g[i]; u[i] == 0 is a visit. Return the answers of the visits.
    static List<Integer> attend(int q, int[] t, int[] u, int[] g) {
        Comparator<long[]> order = (a, b) -> a[0] != b[0] ? Long.compare(b[0], a[0]) : Long.compare(a[1], b[1]);
        PriorityQueue<long[]> growing = new PriorityQueue<>(order);
        PriorityQueue<long[]> still = new PriorityQueue<>(order);
        int total = 0;
        List<Integer> out = new ArrayList<>();
        for (int i = 0; i < q; i++) {
            if (u[i] > 0) {
                total++;
                if (g[i] == 1) growing.add(new long[] {(long) u[i] - t[i], total});  // viz: add
                else still.add(new long[] {u[i], total});  // viz: keep
                continue;
            }
            boolean useGrowing = !growing.isEmpty();
            if (useGrowing && !still.isEmpty()) {
                long[] first = {growing.peek()[0] + t[i], growing.peek()[1]};
                useGrowing = order.compare(first, still.peek()) < 0;
            }
            if (useGrowing) out.add((int) growing.poll()[1]);  // viz: pick
            else if (!still.isEmpty()) out.add((int) still.poll()[1]);  // viz: take
            else out.add(-1);  // viz: none
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[] t = new int[q], u = new int[q], g = new int[q];
        for (int i = 0; i < q; i++) {
            t[i] = in.nextInt();
            u[i] = in.nextInt();
            g[i] = in.nextInt();
        }
        StringBuilder line = new StringBuilder();
        for (int x : attend(q, t, u, g)) line.append(line.length() > 0 ? " " : "").append(x);
        System.out.println(line);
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
