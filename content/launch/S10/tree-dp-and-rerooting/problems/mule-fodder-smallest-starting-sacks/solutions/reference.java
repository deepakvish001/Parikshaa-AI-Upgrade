import java.io.*;
import java.util.*;

public class Main {
    // Arrays are indexed 1..n; par and eat are used from 2. Return the smallest starting load.
    static long smallestStart(int n, int[] gift, int[] par, int[] eat) {
        List<List<long[]>> gains = new ArrayList<>(), losses = new ArrayList<>();
        for (int i = 0; i <= n; i++) {
            gains.add(new ArrayList<>());
            losses.add(new ArrayList<>());
        }
        for (int v = n; v >= 1; v--) {
            long cost = v > 1 ? eat[v] : 0;
            long stock = gift[v] - cost;
            long need = cost;
            gains.get(v).sort((a, b) -> Long.compare(a[0], b[0]));
            losses.get(v).sort((a, b) -> Long.compare(b[0] + b[1], a[0] + a[1]));
            for (long[] job : gains.get(v)) {
                need = Math.max(need, job[0] - stock);
                stock += job[1];  // viz: take_gain
            }
            for (long[] job : losses.get(v)) {
                need = Math.max(need, job[0] - stock);
                stock += job[1];  // viz: take_loss
            }
            stock -= cost;
            need = Math.max(need, -stock);
            if (v == 1) return need;
            if (stock >= 0)
                gains.get(par[v]).add(new long[] {need, stock});  // viz: branch_gain
            else
                losses.get(par[v]).add(new long[] {need, stock});  // viz: branch_loss
        }
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] gift = new int[n + 1], par = new int[n + 1], eat = new int[n + 1];
        for (int i = 1; i <= n; i++) gift[i] = in.nextInt();
        for (int i = 2; i <= n; i++) par[i] = in.nextInt();
        for (int i = 2; i <= n; i++) eat[i] = in.nextInt();
        System.out.println(smallestStart(n, gift, par, eat));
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
