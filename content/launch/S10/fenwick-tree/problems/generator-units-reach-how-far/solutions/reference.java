import java.io.*;
import java.util.*;

public class Main {
    // ops[k] is {1, i, x} or {2, l, s}. Return the answers of the type 2 messages.
    static List<Integer> farthestHouse(int n, long[] need, long[][] ops) {
        long[] now = new long[n + 1];
        long[] tree = new long[n + 1];
        List<Integer> out = new ArrayList<>();
        for (int i = 1; i <= n; i++) {
            now[i] = need[i - 1];
            tree[i] += now[i];
            int j = i + (i & -i);
            if (j <= n) tree[j] += tree[i];
        }
        int top = 1;
        while (top * 2 <= n) top *= 2;
        for (long[] op : ops) {
            int a = (int) op[1];
            if (op[0] == 1) {
                long change = op[2] - now[a];
                now[a] = op[2];
                for (; a <= n; a += a & -a) tree[a] += change;
            } else {
                long left = op[2];
                for (int j = a - 1; j > 0; j -= j & -j) left += tree[j];
                int at = 0;
                for (int step = top; step > 0; step /= 2) {
                    if (at + step <= n && tree[at + step] <= left) {
                        at += step;
                        left -= tree[at];
                    }
                }
                out.add(at);  // viz: reach
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] need = new long[n];
        for (int i = 0; i < n; i++) need[i] = in.nextLong();
        long[][] ops = new long[q][3];
        for (long[] op : ops) for (int k = 0; k < 3; k++) op[k] = in.nextLong();
        StringBuilder sb = new StringBuilder();
        for (int x : farthestHouse(n, need, ops)) sb.append(x).append('\n');
        System.out.print(sb);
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
